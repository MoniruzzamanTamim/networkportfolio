import React, { useCallback, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../../Auth/AuthContext";
import { requestBackend } from "../../utils/backendApi";
import "../AdminRegistrationRequests/AdminRegistrationRequests.css";
import "./AdminCurrentUsers.css";

const formatDate = (date) => {
  if (!date) return "Date not available";
  const parsedDate = new Date(date);
  return Number.isNaN(parsedDate.getTime())
    ? "Date not available"
    : parsedDate.toLocaleString();
};

const AdminCurrentUsers = () => {
  const { user } = useAuth();
  const [users, setUsers] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [processingUid, setProcessingUid] = useState("");
  const [processingAction, setProcessingAction] = useState("");
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");

  const loadUsers = useCallback(async () => {
    setIsLoading(true);
    setError("");

    try {
      const data = await requestBackend("/api/admin/users", {
        user,
        forceRefreshToken: true,
      });
      setUsers(data);
    } catch (loadError) {
      setError(loadError.message);
    } finally {
      setIsLoading(false);
    }
  }, [user]);

  useEffect(() => {
    loadUsers();
  }, [loadUsers]);

  const handleResetPassword = async (currentUser) => {
    if (!window.confirm(`Send a password reset email to ${currentUser.email}?`)) return;

    setProcessingUid(currentUser.uid);
    setProcessingAction("reset");
    setError("");
    setNotice("");

    try {
      const data = await requestBackend(
        `/api/admin/users/${encodeURIComponent(currentUser.uid)}/reset-password`,
        { method: "POST", user, forceRefreshToken: true }
      );
      setNotice(data.message);
    } catch (resetError) {
      setError(resetError.message);
    } finally {
      setProcessingUid("");
      setProcessingAction("");
    }
  };

  const handleDeleteUser = async (currentUser) => {
    if (!window.confirm(`Permanently delete ${currentUser.name} (${currentUser.email})?`)) return;

    setProcessingUid(currentUser.uid);
    setProcessingAction("delete");
    setError("");
    setNotice("");

    try {
      const data = await requestBackend(
        `/api/admin/users/${encodeURIComponent(currentUser.uid)}`,
        { method: "DELETE", user, forceRefreshToken: true }
      );
      setNotice(data.message);
      await loadUsers();
    } catch (deleteError) {
      setError(deleteError.message);
    } finally {
      setProcessingUid("");
      setProcessingAction("");
    }
  };

  return (
    <main className="registration-admin">
      <div className="registration-admin__grid" aria-hidden="true" />
      <div className="registration-admin__container">
        <header className="registration-admin__header">
          <div>
            <p className="registration-admin__eyebrow">Admin / User management</p>
            <h1>Current Users</h1>
            <p>Accounts appear here after the user sets a password.</p>
          </div>
          <div className="registration-admin__header-links">
            <Link to="/admin/registration-requests">Registration requests</Link>
            <Link to="/profile">My Profile</Link>
          </div>
        </header>

        {error && <p className="registration-admin__error" role="alert">{error}</p>}
        {notice && <p className="registration-admin__notice" role="status">{notice}</p>}

        <section className="registration-admin__card" aria-label="Current users">
          <div className="registration-admin__card-heading">
            <div>
              <span>ACTIVE ACCOUNTS</span>
              <h2>Users who have set a password</h2>
            </div>
            <button type="button" onClick={loadUsers} disabled={isLoading}>
              {isLoading ? "Refreshing…" : "Refresh"}
            </button>
          </div>

          {isLoading ? (
            <p className="registration-admin__empty" role="status">Loading users…</p>
          ) : users.length === 0 ? (
            <p className="registration-admin__empty">
              No users have completed password setup yet.
            </p>
          ) : (
            <div className="registration-admin__list">
              {users.map((currentUser) => {
                const isProcessing = processingUid === currentUser.uid;
                const initials = currentUser.name.trim().slice(0, 1).toUpperCase() || "U";

                return (
                  <article className="registration-admin__request current-users__row" key={currentUser.uid}>
                    <div className="registration-admin__request-info">
                      {currentUser.photoURL ? (
                        <img
                          className="registration-admin__avatar current-users__photo"
                          src={currentUser.photoURL}
                          alt=""
                        />
                      ) : (
                        <div className="registration-admin__avatar" aria-hidden="true">
                          {initials}
                        </div>
                      )}
                      <div className="current-users__details">
                        <h3>{currentUser.name}</h3>
                        <p>{currentUser.email}</p>
                        <span className="current-users__role">{currentUser.role}</span>
                        <time dateTime={currentUser.registeredAt || undefined}>
                          Registered: {formatDate(currentUser.registeredAt)}
                        </time>
                        {!currentUser.emailVerified && (
                          <span className="current-users__unverified">Email not verified</span>
                        )}
                      </div>
                    </div>

                    <div className="registration-admin__request-actions current-users__actions">
                      <button
                        type="button"
                        className="registration-admin__approve"
                        disabled={Boolean(processingUid)}
                        onClick={() => handleResetPassword(currentUser)}
                      >
                        {isProcessing && processingAction === "reset" ? "Sending…" : "Reset Password"}
                      </button>
                      <button
                        type="button"
                        className="registration-admin__reject"
                        disabled={Boolean(processingUid)}
                        onClick={() => handleDeleteUser(currentUser)}
                      >
                        {isProcessing && processingAction === "delete" ? "Deleting…" : "Delete User"}
                      </button>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </section>
      </div>
    </main>
  );
};

export default AdminCurrentUsers;
