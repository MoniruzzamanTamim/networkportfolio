const express = require('express');
const cors = require('cors');
const axios = require('axios');
const macLookup = require('mac-lookup');
const { rateLimit } = require('express-rate-limit');
const {
  applicationDefault,
  cert,
  getApp,
  getApps,
  initializeApp
} = require('firebase-admin/app');
const { getAuth } = require('firebase-admin/auth');
const { getDatabase, ServerValue } = require('firebase-admin/database');
require('dotenv').config();

const app = express();
let firebaseServices;

const getFirebaseServices = () => {
  if (firebaseServices) return firebaseServices;

  const databaseURL = process.env.FIREBASE_DATABASE_URL;
  if (!databaseURL) {
    throw new Error('Firebase Realtime Database URL is not configured.');
  }

  const serviceAccountJson = process.env.FIREBASE_SERVICE_ACCOUNT_JSON;
  const serviceAccount = serviceAccountJson
    ? JSON.parse(serviceAccountJson)
    : null;
  const credential = serviceAccount
    ? cert(serviceAccount)
    : applicationDefault();
  const firebaseApp = getApps().length
    ? getApp()
    : initializeApp({ credential, databaseURL });

  firebaseServices = {
    auth: getAuth(firebaseApp),
    database: getDatabase(firebaseApp, databaseURL)
  };

  return firebaseServices;
};

const registrationRequestLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 5,
  standardHeaders: true,
  legacyHeaders: false,
  message: { error: 'Too many registration requests. Please try again later.' }
});

const requireAdmin = async (req, res, next) => {
  const adminEmail = process.env.ADMIN_EMAIL?.trim().toLowerCase();
  const authorization = req.get('authorization') || '';
  const token = authorization.match(/^Bearer\s+(.+)$/i)?.[1];

  if (!adminEmail) {
    return res.status(503).json({ error: 'Admin access is not configured.' });
  }
  if (!token) {
    return res.status(401).json({ error: 'Sign in with the administrator account.' });
  }

  try {
    const { auth } = getFirebaseServices();
    const decodedToken = await auth.verifyIdToken(token, true);

    if (
      !decodedToken.email ||
      decodedToken.email.toLowerCase() !== adminEmail ||
      !decodedToken.email_verified
    ) {
      return res.status(403).json({ error: 'Administrator access required.' });
    }

    req.adminEmail = decodedToken.email;
    next();
  } catch (error) {
    console.error('Admin authentication error:', error.message);
    return res.status(401).json({ error: 'Administrator authentication failed.' });
  }
};

const sendPasswordSetupEmail = async (email) => {
  const apiKey = process.env.FIREBASE_WEB_API_KEY;
  if (!apiKey) {
    throw new Error('Firebase web API key is not configured.');
  }

  await axios.post(
    `https://identitytoolkit.googleapis.com/v1/accounts:sendOobCode?key=${encodeURIComponent(apiKey)}`,
    { requestType: 'PASSWORD_RESET', email },
    { timeout: 10000 }
  );
};

const registrationRequestData = (id, data) => {
  const toIsoString = (timestamp) =>
    Number.isFinite(timestamp) ? new Date(timestamp).toISOString() : null;

  return {
    id,
    name: data.name,
    email: data.email,
    status: data.status,
    createdAt: toIsoString(data.createdAt),
    reviewedAt: toIsoString(data.reviewedAt)
  };
};

const listAllAuthUsers = async (auth) => {
  const users = [];
  let pageToken;

  do {
    const page = await auth.listUsers(1000, pageToken);
    users.push(...page.users);
    pageToken = page.pageToken;
  } while (pageToken);

  return users;
};

const timestampToIsoString = (timestamp) => {
  if (timestamp === null || timestamp === undefined || timestamp === '') return null;
  const date = new Date(timestamp);
  return Number.isNaN(date.getTime()) ? null : date.toISOString();
};

const transactRegistrationRequest = async (requestRef, updateRequest) => {
  const initialSnapshot = await requestRef.once('value');
  const initialRequest = initialSnapshot.val();
  if (!initialRequest) {
    return { committed: false, currentRequest: null };
  }

  let firstAttempt = true;
  const transaction = await requestRef.transaction((currentRequest) => {
    const request = currentRequest || (firstAttempt ? initialRequest : null);
    firstAttempt = false;
    return request ? updateRequest(request) : undefined;
  });

  if (transaction.committed) {
    return { committed: true, request: transaction.snapshot.val() };
  }

  const latestSnapshot = await requestRef.once('value');
  return { committed: false, currentRequest: latestSnapshot.val() };
};

// ==========================================
// 1. DYNAMIC CORS CONFIGURATION
// ==========================================
const allowedOrigins = [
  'http://localhost:3000',
  'http://127.0.0.1:3000',
  'https://tamimnetwork.vercel.app'
];

app.use(cors({
  origin: function (origin, callback) {
    if (!origin) return callback(null, true);
    const clientUrl = process.env.CLIENT_URL;

    if (allowedOrigins.includes(origin) || origin === clientUrl) {
      return callback(null, true);
    } else {
      return callback(new Error('Origin not allowed by CORS'));
    }
  },
  credentials: true
}));

app.use(express.json({ limit: '10kb' }));

app.post('/api/registration-requests', registrationRequestLimiter, async (req, res) => {
  const name = typeof req.body?.name === 'string'
    ? req.body.name.trim().replace(/\s+/g, ' ')
    : '';
  const email = typeof req.body?.email === 'string'
    ? req.body.email.trim().toLowerCase()
    : '';

  if (
    !name ||
    name.length > 80 ||
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ||
    email.length > 254
  ) {
    return res.status(400).json({ error: 'Enter a valid name and email address.' });
  }

  try {
    const { database } = getFirebaseServices();
    const requestsRef = database.ref('registrationRequests');
    const existingRequests = await requestsRef
      .orderByChild('email')
      .equalTo(email)
      .once('value');
    const hasOpenRequest = Object.values(existingRequests.val() || {}).some(
      (request) => ['pending', 'processing', 'invitation_failed', 'approved'].includes(request.status)
    );

    if (!hasOpenRequest) {
      await requestsRef.push().set({
        name,
        email,
        status: 'pending',
        createdAt: ServerValue.TIMESTAMP,
        updatedAt: ServerValue.TIMESTAMP
      });
    }

    return res.status(202).json({
      message: 'Your request has been submitted for review. If approved, you will receive an email to set your password.'
    });
  } catch (error) {
    console.error('Registration request error:', error.message);
    return res.status(503).json({
      error: 'Registration requests are temporarily unavailable. Please try again later.'
    });
  }
});

app.get('/api/admin/registration-requests', requireAdmin, async (req, res) => {
  try {
    const { auth, database } = getFirebaseServices();
    const [snapshot, authUsers] = await Promise.all([
      database
        .ref('registrationRequests')
        .orderByChild('createdAt')
        .limitToLast(100)
        .once('value'),
      listAllAuthUsers(auth)
    ]);
    const requests = snapshot.val() || {};
    const passwordSetUserIds = new Set(
      authUsers.filter((user) => Boolean(user.passwordHash)).map((user) => user.uid)
    );

    return res.json(
      Object.entries(requests)
        .filter(([, data]) => !passwordSetUserIds.has(data.authUid))
        .map(([id, data]) => registrationRequestData(id, data))
        .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
    );
  } catch (error) {
    console.error('Registration request list error:', error.message);
    return res.status(503).json({ error: 'Registration requests could not be loaded.' });
  }
});

app.post('/api/admin/registration-requests/:id/approve', requireAdmin, async (req, res) => {
  const { auth, database } = getFirebaseServices();
  const requestRef = database.ref(`registrationRequests/${req.params.id}`);
  let requestData;

  try {
    const transaction = await transactRegistrationRequest(requestRef, (currentRequest) => {
      if (!['pending', 'invitation_failed'].includes(currentRequest.status)) return;
      const timestamp = Date.now();
      return {
        ...currentRequest,
        status: 'processing',
        reviewedBy: req.adminEmail,
        reviewedAt: timestamp,
        updatedAt: timestamp
      };
    });

    if (!transaction.committed) {
      const currentRequest = transaction.currentRequest;
      return res.status(currentRequest ? 409 : 404).json({
        error: currentRequest
          ? 'This request has already been reviewed.'
          : 'Registration request not found.'
      });
    }

    requestData = transaction.request;
  } catch (error) {
    console.error('Registration approval status error:', error.message);
    return res.status(503).json({ error: 'This request could not be approved right now.' });
  }

  let userRecord;
  try {
    if (requestData.authUid) {
      userRecord = await auth.getUser(requestData.authUid);
    } else {
      try {
        await auth.getUserByEmail(requestData.email);
        throw new Error('An account already exists for this email.');
      } catch (lookupError) {
        if (lookupError.code !== 'auth/user-not-found') throw lookupError;
      }

      userRecord = await auth.createUser({
        email: requestData.email,
        displayName: requestData.name,
        emailVerified: false
      });
    }

    const userProfileRef = database.ref(`users/${userRecord.uid}`);
    const profileSnapshot = await userProfileRef.once('value');
    const existingProfile = profileSnapshot.val() || {};
    await userProfileRef.update({
      name: existingProfile.name || userRecord.displayName || requestData.name,
      email: existingProfile.email || userRecord.email || requestData.email,
      photoURL: existingProfile.photoURL || userRecord.photoURL || null,
      role: 'User',
      createdAt: existingProfile.createdAt || Date.parse(userRecord.metadata.creationTime) || Date.now(),
      registeredAt: existingProfile.registeredAt || requestData.createdAt || Date.now()
    });

    await sendPasswordSetupEmail(requestData.email);
    await requestRef.update({
      authUid: userRecord.uid,
      status: 'approved',
      approvedAt: ServerValue.TIMESTAMP,
      updatedAt: ServerValue.TIMESTAMP
    });

    return res.json({
      message: 'Account created and password setup email sent.'
    });
  } catch (error) {
    console.error('Registration approval error:', error.message);
    try {
      await requestRef.update({
        authUid: userRecord?.uid || requestData.authUid || null,
        status: userRecord ? 'invitation_failed' : 'pending',
        updatedAt: ServerValue.TIMESTAMP
      });
    } catch (updateError) {
      console.error('Registration request status update error:', updateError.message);
    }

    return res.status(502).json({
      error: userRecord
        ? 'The account exists, but the password setup email could not be sent. Retry approval to resend it.'
        : 'The account could not be created. Please try again.'
    });
  }
});

app.post('/api/admin/registration-requests/:id/reject', requireAdmin, async (req, res) => {
  try {
    const { database } = getFirebaseServices();
    const requestRef = database.ref(`registrationRequests/${req.params.id}`);
    const transaction = await transactRegistrationRequest(requestRef, (currentRequest) => {
      if (currentRequest.status !== 'pending') return;
      const timestamp = Date.now();
      return {
        ...currentRequest,
        status: 'rejected',
        reviewedBy: req.adminEmail,
        reviewedAt: timestamp,
        updatedAt: timestamp
      };
    });

    if (!transaction.committed) {
      const currentRequest = transaction.currentRequest;
      return res.status(currentRequest ? 409 : 404).json({
        error: currentRequest
          ? 'Only pending requests can be rejected.'
          : 'Registration request not found.'
      });
    }

    return res.json({ message: 'Registration request rejected.' });
  } catch (error) {
    console.error('Registration rejection error:', error.message);
    return res.status(error.statusCode || 503).json({
      error: error.statusCode ? error.message : 'This request could not be rejected right now.'
    });
  }
});

app.post('/api/admin/registration-requests/:id/resend-setup-email', requireAdmin, async (req, res) => {
  try {
    const { auth, database } = getFirebaseServices();
    const requestRef = database.ref(`registrationRequests/${req.params.id}`);
    const requestSnapshot = await requestRef.once('value');
    const requestData = requestSnapshot.val();

    if (!requestData) {
      return res.status(404).json({ error: 'Registration request not found.' });
    }

    if (!['approved', 'invitation_failed'].includes(requestData.status) || !requestData.authUid) {
      return res.status(409).json({ error: 'There is no approved account to send an email to.' });
    }

    await auth.getUser(requestData.authUid);
    await sendPasswordSetupEmail(requestData.email);
    await requestRef.update({
      status: 'approved',
      updatedAt: ServerValue.TIMESTAMP
    });

    return res.json({ message: 'A new password setup email has been sent.' });
  } catch (error) {
    console.error('Password setup email resend error:', error.message);
    return res.status(502).json({
      error: 'The password setup email could not be sent. Please try again.'
    });
  }
});

app.get('/api/admin/users', requireAdmin, async (req, res) => {
  try {
    const { auth, database } = getFirebaseServices();
    const [authUsers, profilesSnapshot, requestsSnapshot] = await Promise.all([
      listAllAuthUsers(auth),
      database.ref('users').once('value'),
      database.ref('registrationRequests').once('value')
    ]);
    const profiles = profilesSnapshot.val() || {};
    const requests = requestsSnapshot.val() || {};
    const registrationTimes = new Map();

    Object.values(requests).forEach((request) => {
      if (request.authUid && request.createdAt && !registrationTimes.has(request.authUid)) {
        registrationTimes.set(request.authUid, request.createdAt);
      }
    });

    const adminEmail = process.env.ADMIN_EMAIL?.trim().toLowerCase();
    const users = authUsers
      .filter((user) => (
        Boolean(user.passwordHash) &&
        user.email?.toLowerCase() !== adminEmail
      ))
      .map((user) => {
        const profile = profiles[user.uid] || {};
        const registeredAt =
          profile.registeredAt ||
          registrationTimes.get(user.uid) ||
          Date.parse(user.metadata.creationTime);

        return {
          uid: user.uid,
          name: profile.name || user.displayName || user.email?.split('@')[0] || 'User',
          email: user.email || '',
          photoURL: profile.photoURL || user.photoURL || null,
          role: profile.role || 'User',
          emailVerified: user.emailVerified,
          registeredAt: timestampToIsoString(registeredAt),
          lastSignInAt: user.metadata.lastSignInTime || null
        };
      })
      .sort((a, b) => new Date(b.registeredAt || 0) - new Date(a.registeredAt || 0));

    return res.json(users);
  } catch (error) {
    console.error('Current user list error:', error.message);
    return res.status(503).json({ error: 'Current users could not be loaded.' });
  }
});

app.post('/api/admin/users/:uid/reset-password', requireAdmin, async (req, res) => {
  try {
    const { auth } = getFirebaseServices();
    const user = await auth.getUser(req.params.uid);

    if (!user.email) {
      return res.status(409).json({ error: 'This account does not have an email address.' });
    }

    await sendPasswordSetupEmail(user.email);
    return res.json({ message: `A password reset email has been sent to ${user.email}.` });
  } catch (error) {
    console.error('Current user password reset error:', error.message);
    return res.status(error.code === 'auth/user-not-found' ? 404 : 502).json({
      error: error.code === 'auth/user-not-found'
        ? 'This user no longer exists.'
        : 'The password reset email could not be sent. Please try again.'
    });
  }
});

app.delete('/api/admin/users/:uid', requireAdmin, async (req, res) => {
  try {
    const { auth, database } = getFirebaseServices();
    let userRecord;

    try {
      userRecord = await auth.getUser(req.params.uid);
    } catch (error) {
      if (error.code !== 'auth/user-not-found') throw error;
    }

    const adminEmail = process.env.ADMIN_EMAIL?.trim().toLowerCase();
    if (userRecord?.email?.toLowerCase() === adminEmail) {
      return res.status(403).json({ error: 'The configured administrator account cannot be deleted here.' });
    }

    const linkedRequests = await database
      .ref('registrationRequests')
      .orderByChild('authUid')
      .equalTo(req.params.uid)
      .once('value');
    const updates = {
      [`users/${req.params.uid}`]: null
    };

    Object.keys(linkedRequests.val() || {}).forEach((requestId) => {
      updates[`registrationRequests/${requestId}`] = null;
    });

    if (userRecord) {
      await auth.deleteUser(req.params.uid);
    }
    await database.ref().update(updates);

    return res.json({
      message: userRecord
        ? 'The user account and profile have been deleted.'
        : 'The user profile has been cleaned up.'
    });
  } catch (error) {
    console.error('Current user deletion error:', error.message);
    return res.status(503).json({
      error: 'The user could not be completely deleted. Please refresh and try again.'
    });
  }
});

// ==========================================
// 2. ISP & IP INFORMATION ROUTE
// ==========================================
app.get('/api/ip-info', async (req, res) => {
  try {
    let clientIp = req.headers['x-forwarded-for']?.split(',')[0] || req.socket.remoteAddress;

    let apiUrl = 'http://ip-api.com/json/';
    if (clientIp && clientIp !== '::1' && clientIp !== '127.0.0.1' && !clientIp.includes('127.0.0.1')) {
      apiUrl = `http://ip-api.com/json/${clientIp}`;
    }

    const response = await axios.get(apiUrl);
    
    res.json({
      status: response.data.status,
      query: response.data.query,
      ipv6: "Not detected",           
      isp: response.data.isp,
      city: response.data.city,
      regionName: response.data.regionName,
      country: response.data.country,
      lat: response.data.lat,
      lon: response.data.lon
    });
  } catch (error) {
    console.error("Backend IP Fetch Error:", error.message);
    res.status(500).json({ status: 'fail', error: 'IP fetch error' });
  }
});

// ==========================================
// 3. MAC ADDRESS VENDOR LOOKUP ROUTE (Using macvendorlookup.com API)
// ==========================================
app.get('/api/lookup/:mac', async (req, res) => {
  const macAddress = req.params.mac;

  try {
    const response = await axios.get(`https://www.macvendorlookup.com/api/v2/${macAddress}`);
    
    // API-ti jodi valid vendor pae tahole array ba object akare data dey
    if (response.data && response.data.length > 0) {
      res.json({ 
        success: true, 
        vendor: response.data[0].company // Company ba Vendor name
      });
    } else {
      res.status(404).json({ 
        success: false, 
        message: 'Vendor not found for this MAC address' 
      });
    }
  } catch (error) {
    console.error("MAC Lookup Error:", error.message);
    res.status(404).json({ 
      success: false, 
      message: 'Vendor not found or invalid MAC address' 
    });
  }
});
// ==========================================
// SERVER LISTEN
// ==========================================
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Backend server running on port ${PORT}`);
});

module.exports = app;