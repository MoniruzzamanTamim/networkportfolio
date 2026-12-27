import React, { useEffect, useState } from "react";
import {
  EmailAuthProvider,
  reauthenticateWithCredential,
  updatePassword,
  updateProfile,
} from "firebase/auth";
import { ref as databaseRef, set as setDatabase } from "firebase/database";
import { Link } from "react-router-dom";
import { useAuth } from "../../Auth/AuthContext";
import { auth, database } from "../../firebase/firebase";
import profileImage from "../../assets/Image/me-1.jpg";
import "./Profile.css";

const MAX_PROFILE_IMAGE_SIZE = 5 * 1024 * 1024;
const MAX_PROFILE_PHOTO_DIMENSION = 256;
const MAX_PROFILE_PHOTO_DATA_LENGTH = 200000;
const ALLOWED_PROFILE_IMAGE_TYPES = ["image/jpeg", "image/png", "image/webp"];

const compressProfilePhoto = (file) =>
  new Promise((resolve, reject) => {
    const image = new Image();
    const objectUrl = URL.createObjectURL(file);
    const releaseObjectUrl = () => URL.revokeObjectURL(objectUrl);

    image.onload = () => {
      releaseObjectUrl();
      try {
        if (!image.naturalWidth || !image.naturalHeight) {
          throw new Error("The selected photo has invalid dimensions.");
        }

        const scale = Math.min(
          1,
          MAX_PROFILE_PHOTO_DIMENSION / image.naturalWidth,
          MAX_PROFILE_PHOTO_DIMENSION / image.naturalHeight
        );
        const canvas = document.createElement("canvas");
        canvas.width = Math.max(1, Math.round(image.naturalWidth * scale));
        canvas.height = Math.max(1, Math.round(image.naturalHeight * scale));

        const context = canvas.getContext("2d");
        if (!context) {
          throw new Error("The browser could not prepare the selected image.");
        }

        context.fillStyle = getComputedStyle(document.documentElement)
          .getPropertyValue("--btn-primary-text")
          .trim();
        context.fillRect(0, 0, canvas.width, canvas.height);
        context.drawImage(image, 0, 0, canvas.width, canvas.height);

        for (const quality of [0.78, 0.65, 0.52, 0.4]) {
          const photoData = canvas.toDataURL("image/jpeg", quality);
          if (photoData.length <= MAX_PROFILE_PHOTO_DATA_LENGTH) {
            resolve(photoData);
            return;
          }
        }

        throw new Error("The compressed photo is still too large for Realtime Database.");
      } catch (error) {
        reject(error);
      }
    };

    image.onerror = () => {
      releaseObjectUrl();
      reject(new Error("The selected photo could not be decoded."));
    };
    image.src = objectUrl;
  });

const getProfilePhotoErrorMessage = (error, failedStep) => {
  const errorCode = error.code || "unknown";

  if (
    errorCode === "database/permission-denied" ||
    errorCode.includes("PERMISSION_DENIED")
  ) {
    return "Realtime Database denied the profile photo update. Publish database.rules.json and check the signed-in user's profile rules.";
  }

  return `Could not ${failedStep} (Firebase error: ${errorCode}). ${error.message || "Check the Firebase Realtime Database rules."}`;
};

const Profile = () => {
  const { user, profile, refreshUser } = useAuth();
  const displayName = profile?.name || user?.displayName || user?.email?.split("@")[0] || "Network operator";
  const adminEmail = process.env.REACT_APP_ADMIN_EMAIL?.trim().toLowerCase();
  const isAdmin = Boolean(adminEmail && user?.email?.toLowerCase() === adminEmail);
  const defaultPhotoUrl = profile?.photoURL || user?.photoURL || (isAdmin ? profileImage : "");
  const [name, setName] = useState(profile?.name || user?.displayName || "");
  const [savedPhotoData, setSavedPhotoData] = useState("");
  const [selectedImage, setSelectedImage] = useState(null);
  const [photoPreview, setPhotoPreview] = useState(defaultPhotoUrl);
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [busyAction, setBusyAction] = useState("");
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");

  const providers = user?.providerData
    ?.map(({ providerId }) => (providerId === "password" ? "Email & password" : providerId))
    .join(", ");
  const profileDetails = [
    { label: "Email address", value: profile?.email || user?.email || "Not available" },
    { label: "Role", value: profile?.role || (isAdmin ? "Admin" : "User") },
    { label: "Sign-in method", value: providers || "Email & password" },
    { label: "Email status", value: user?.emailVerified ? "Verified" : "Not verified" },
    { label: "Member since", value: user?.metadata?.creationTime || "Not available" },
  ];

  useEffect(() => {
    setName(profile?.name || user?.displayName || "");
  }, [profile?.name, user?.displayName]);

  useEffect(() => {
    setSavedPhotoData("");
  }, [user?.uid]);

  const currentPhotoUrl = profile?.photoURL || savedPhotoData || user?.photoURL || (isAdmin ? profileImage : "");

  useEffect(() => {
    if (!selectedImage) {
      setPhotoPreview(currentPhotoUrl);
      return undefined;
    }

    const objectUrl = URL.createObjectURL(selectedImage);
    setPhotoPreview(objectUrl);
    return () => URL.revokeObjectURL(objectUrl);
  }, [selectedImage, currentPhotoUrl]);

  const clearFeedback = () => {
    setError("");
    setNotice("");
  };

  const handleNameSubmit = async (event) => {
    event.preventDefault();
    clearFeedback();
    const nextName = name.trim();

    if (!nextName) {
      setError("Enter a name before saving.");
      return;
    }

    setBusyAction("name");
    let profileSaved = false;
    try {
      await setDatabase(databaseRef(database, `users/${user.uid}/name`), nextName);
      profileSaved = true;
      await updateProfile(user, { displayName: nextName });
      await refreshUser();
      setNotice("Your name has been updated.");
    } catch (updateError) {
      console.error("Profile name update error:", updateError);
      setError(
        profileSaved
          ? "Your name was saved, but the sign-in profile could not be synchronized."
          : "Your name could not be saved to Realtime Database. Check its rules and try again."
      );
    } finally {
      setBusyAction("");
    }
  };

  const handleImageSelection = (event) => {
    clearFeedback();
    const file = event.target.files?.[0];
    if (!file) return;

    if (!ALLOWED_PROFILE_IMAGE_TYPES.includes(file.type)) {
      setSelectedImage(null);
      setError("Choose a JPG, PNG, or WebP image.");
      event.target.value = "";
      return;
    }

    if (file.size > MAX_PROFILE_IMAGE_SIZE) {
      setSelectedImage(null);
      setError("Profile photos must be 5 MB or smaller.");
      event.target.value = "";
      return;
    }

    setSelectedImage(file);
  };

  const handlePhotoSave = async () => {
    if (!selectedImage) {
      setError("Choose a profile photo first.");
      return;
    }

    clearFeedback();
    setBusyAction("photo");

    let profileSaved = false;
    let failedStep = "compress the selected image";
    try {
      const photoData = await compressProfilePhoto(selectedImage);
      failedStep = "save the compressed photo to Realtime Database";
      await setDatabase(databaseRef(database, `users/${user.uid}/photoURL`), photoData);
      profileSaved = true;
      setSavedPhotoData(photoData);
      await refreshUser();
      setSelectedImage(null);
      setNotice("Your profile photo has been updated.");
    } catch (uploadError) {
      console.error("Profile photo update error:", uploadError);
      setError(
        profileSaved
          ? "Your photo was saved, but the profile could not be refreshed. Reload the page to see it."
          : getProfilePhotoErrorMessage(uploadError, failedStep)
      );
    } finally {
      setBusyAction("");
    }
  };

  const handlePasswordSubmit = async (event) => {
    event.preventDefault();
    clearFeedback();

    if (!user?.providerData?.some(({ providerId }) => providerId === "password")) {
      setError("Password changes are available for email and password accounts.");
      return;
    }
    if (newPassword.length < 6) {
      setError("Your new password must be at least 6 characters.");
      return;
    }
    if (newPassword !== confirmPassword) {
      setError("The new password and confirmation do not match.");
      return;
    }

    setBusyAction("password");
    try {
      const credential = EmailAuthProvider.credential(user.email, currentPassword);
      await reauthenticateWithCredential(auth.currentUser, credential);
      await updatePassword(auth.currentUser, newPassword);
      setCurrentPassword("");
      setNewPassword("");
      setConfirmPassword("");
      setNotice("Your password has been changed.");
    } catch (passwordError) {
      console.error("Password update error:", passwordError);
      if (passwordError.code === "auth/invalid-credential" || passwordError.code === "auth/wrong-password") {
        setError("Your current password is incorrect.");
      } else if (passwordError.code === "auth/weak-password") {
        setError("Choose a stronger password.");
      } else if (passwordError.code === "auth/requires-recent-login") {
        setError("Please sign out and sign in again before changing your password.");
      } else {
        setError("Your password could not be changed. Please try again.");
      }
    } finally {
      setBusyAction("");
    }
  };

  return (
    <main className="account-profile">
      <div className="account-profile__grid" aria-hidden="true" />
      <div className="account-profile__container">
        <header className="account-profile__header">
          <div>
            <p className="account-profile__eyebrow">Account / Personal space</p>
            <h1>My Profile</h1>
            <p className="account-profile__intro">
              Update your personal details and keep your sign-in secure.
            </p>
          </div>
          <span className="account-profile__status">
            <span />
            Signed in
          </span>
        </header>

        {(error || notice) && (
          <p className={`account-profile__feedback${error ? " is-error" : ""}`} role={error ? "alert" : "status"}>
            {error || notice}
          </p>
        )}

        <section className="account-profile__card" aria-labelledby="account-profile-name">
          <div className="account-profile__identity">
            {photoPreview ? (
              <img
                className="account-profile__avatar"
                src={photoPreview}
                alt={`${displayName} profile`}
              />
            ) : (
              <div className="account-profile__avatar account-profile__avatar--initials" aria-label={`${displayName} profile`}>
                {displayName.slice(0, 1).toUpperCase()}
              </div>
            )}
            <div className="account-profile__identity-copy">
              <p className="account-profile__label">Network account</p>
              <h2 id="account-profile-name">{displayName}</h2>
              <p>{user?.email || "Signed-in account"}</p>
            </div>
            <div className="account-profile__photo-actions">
              <label className="account-profile__file-button" htmlFor="profile-photo">
                Choose photo
              </label>
              <input
                id="profile-photo"
                type="file"
                accept="image/jpeg,image/png,image/webp"
                onClick={(event) => {
                  event.currentTarget.value = "";
                }}
                onChange={handleImageSelection}
              />
              {selectedImage && (
                <button
                  type="button"
                  className="account-profile__save-button"
                  onClick={handlePhotoSave}
                  disabled={Boolean(busyAction)}
                >
                  {busyAction === "photo" ? "Uploading…" : "Save photo"}
                </button>
              )}
              <span>JPG, PNG or WebP · up to 5 MB</span>
            </div>
          </div>

          <div className="account-profile__details">
            <div className="account-profile__section-heading">
              <div>
                <p className="account-profile__label">Personal information</p>
                <h3>Account details</h3>
              </div>
              <span className="account-profile__badge">Email is protected</span>
            </div>

            <form className="account-profile__form" onSubmit={handleNameSubmit}>
              <label htmlFor="profile-name">Full name</label>
              <div className="account-profile__input-action">
                <input
                  id="profile-name"
                  type="text"
                  value={name}
                  maxLength={80}
                  onChange={(event) => setName(event.target.value)}
                  required
                />
                <button type="submit" disabled={Boolean(busyAction)}>
                  {busyAction === "name" ? "Saving…" : "Save name"}
                </button>
              </div>
            </form>

            <div className="account-profile__email-field">
              <label htmlFor="profile-email">Email address</label>
              <input id="profile-email" type="email" value={profile?.email || user?.email || ""} readOnly />
              <small>Email changes are disabled for this account.</small>
            </div>

            <dl className="account-profile__metadata">
              {profileDetails.slice(1).map((detail) => (
                <div className="account-profile__detail" key={detail.label}>
                  <dt>{detail.label}</dt>
                  <dd>{detail.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        <section className="account-profile__password-card" aria-labelledby="profile-password-title">
          <div className="account-profile__section-heading">
            <div>
              <p className="account-profile__label">Security</p>
              <h3 id="profile-password-title">Change password</h3>
            </div>
          </div>
          <form className="account-profile__password-form" onSubmit={handlePasswordSubmit}>
            <label>
              Current password
              <input
                type="password"
                autoComplete="current-password"
                value={currentPassword}
                onChange={(event) => setCurrentPassword(event.target.value)}
                required
              />
            </label>
            <label>
              New password
              <input
                type="password"
                autoComplete="new-password"
                minLength={6}
                value={newPassword}
                onChange={(event) => setNewPassword(event.target.value)}
                required
              />
            </label>
            <label>
              Confirm new password
              <input
                type="password"
                autoComplete="new-password"
                minLength={6}
                value={confirmPassword}
                onChange={(event) => setConfirmPassword(event.target.value)}
                required
              />
            </label>
            <button type="submit" disabled={Boolean(busyAction)}>
              {busyAction === "password" ? "Updating…" : "Update password"}
            </button>
          </form>
        </section>

        <footer className="account-profile__footer">
          <span>Profile data is linked to your signed-in account.</span>
          <Link to="/premium">Return to Premium</Link>
        </footer>
      </div>
    </main>
  );
};

export default Profile;
