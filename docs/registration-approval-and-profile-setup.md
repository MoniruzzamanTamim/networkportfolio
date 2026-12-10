# Registration approval and profile setup

## Flow

1. A visitor submits their name and email from `/register`. No password is collected or stored while the request is pending. Requests are stored under `registrationRequests` in Firebase Realtime Database.
2. The configured administrator reviews the request at `/admin/registration-requests`.
3. Approval creates the Firebase Authentication user, seeds `/users/{uid}` with profile metadata and the `User` role, and sends Firebase's password setup email. Rejected requests do not create an account.
4. Signed-in users can update their name and profile photo at `/profile`. The name, email, and a resized/compressed photo data URL are stored in Realtime Database. Firebase Storage is not required; passwords remain in Firebase Authentication. Email stays read-only.
5. After a user sets a password, Firebase Authentication's password hash moves the account out of the request queue and into `/admin/current-users`. The page shows the original request time and lets the administrator send a password-reset email or delete the Auth account and its Realtime Database profile/request.

## Firebase setup

1. Enable **Email/Password** in Firebase Authentication and verify the administrator email.
2. Create a Firebase Realtime Database. Firestore and Firebase Storage are not used by this profile flow.
3. Publish `database.rules.json` in the Realtime Database Rules tab. Its `photoURL` validation permits compressed image data up to 200,000 characters.
4. Set `REACT_APP_FIREBASE_DATABASE_URL` in the frontend and `FIREBASE_DATABASE_URL` on the server to the database URL shown in Firebase Console.
5. Grant the server service account the **Firebase Authentication Admin** and **Firebase Realtime Database Admin** roles on this project. Authentication Admin is required for the backend's ID-token revocation check. Store the service-account JSON in a local ignored file and set `GOOGLE_APPLICATION_CREDENTIALS` to that file path; never commit or share the key.
6. Configure `FIREBASE_WEB_API_KEY` on the server. It is the same Firebase web API key used by the client app.
7. Copy `.env.example` values to the frontend environment and `server/.env.example` values to the server environment. Set `ADMIN_EMAIL` and `REACT_APP_ADMIN_EMAIL` to the same verified Firebase administrator email, and set `REACT_APP_BACKEND_URL` to the deployed Express API URL.
8. Set `CLIENT_URL` to the deployed website origin. Keep the Firebase password-reset email template and authorized domains configured for the deployed app.

The Express API verifies Firebase ID tokens and restricts review operations to the verified `ADMIN_EMAIL`. The server uses Firebase Admin `listUsers()` to detect accounts with a password; the password hash is never returned to the frontend. The configured administrator's profile role is `Admin`; approved accounts receive `User`. The `role` field is read-only to clients and is displayed in the account menu and profile page, but it is not used as the authorization check. Keep the server on HTTPS in production. Registration requests are writable only through the server; users can read their own profile and edit only their name and photo data in Realtime Database.

## Local development

Run the frontend and backend in separate terminals:

1. From the project root, run `npm start`.
2. From the `server` directory, run `npm start`. The API listens on `http://localhost:5000`.

If a request shows “Failed to fetch,” make sure the backend is running and `REACT_APP_BACKEND_URL` points to it. Registration also requires the Realtime Database URL, Firebase services, and server credentials listed above. Restart the frontend after changing its environment variables. Do not copy real credentials into either example file.
