import React, { useCallback, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../../Auth/AuthContext";
import { requestBackend } from "../../utils/backendApi";
import "./AdminRegistrationRequests.css";

const formatDate = (date) =>
  date ? new Date(date).toLocaleString() : "Recently submitted";

const AdminRegistrationRequests = () => {
  const { user } = useAuth();
  const [requests, setRequests] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [processingId, setProcessingId] = useState("");
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");

  const loadRequests = useCallback(async () => {
    setIsLoading(true);
    setError("");

    try {
      const data = await requestBackend("/api/admin/registration-requests", {
        user,
        forceRefreshToken: true,
      });
      setRequests(data);
    } catch (loadError) {
      setError(loadError.message);
    } finally {
      setIsLoading(false);
    }
  }, [user]);

  useEffect(() => {
    loadRequests();
  }, [loadRequests]);

  const handleReview = async (request, action) => {
    setProcessingId(request.id);
    setError("");
    setNotice("");

    try {
      const data = await requestBackend(
        `/api/admin/registration-requests/${encodeURIComponent(request.id)}/${action}`,
        { method: "POST", user, forceRefreshToken: true }
      );
      setNotice(data.message);
      await loadRequests();
    } catch (reviewError) {
      setError(reviewError.message);
    } finally {
      setProcessingId("");
    }
  };

  return (
    <main className="registration-admin">
      <div className="registration-admin__grid" aria-hidden="true" />
      <div className="registration-admin__container">
        <header className="registration-admin__header">
          <div>
            <p className="registration-admin__eyebrow">Admin / Access control</p>
            <h1>Registration requests</h1>
            <p>Approve requests to create Firebase accounts and send password setup emails.</p>
          </div>
          <div className="registration-admin__header-links">
            <Link to="/admin/current-users">Current Users</Link>
            <Link to="/profile">My Profile</Link>
          </div>
        </header>

        {error && <p className="registration-admin__error" role="alert">{error}</p>}
        {notice && <p className="registration-admin__notice" role="status">{notice}</p>}

        <section className="registration-admin__card" aria-label="Registration requests">
          <div className="registration-admin__card-heading">
            <div>
              <span>REVIEW QUEUE</span>
              <h2>Recent requests</h2>
            </div>
            <button type="button" onClick={loadRequests} disabled={isLoading}>
              {isLoading ? "Refreshing…" : "Refresh"}
            </button>
          </div>

          {isLoading ? (
            <p className="registration-admin__empty" role="status">Loading requests…</p>
          ) : requests.length === 0 ? (
            <p className="registration-admin__empty">No registration requests yet.</p>
          ) : (
            <div className="registration-admin__list">
              {requests.map((request) => {
                const canApprove = ["pending", "invitation_failed"].includes(request.status);
                const canResendSetupEmail = request.status === "approved";
                const isProcessing = processingId === request.id;

                return (
                  <article className="registration-admin__request" key={request.id}>
                    <div className="registration-admin__request-info">
                      <div className="registration-admin__avatar" aria-hidden="true">
                        {request.name.slice(0, 1).toUpperCase()}
                      </div>
                      <div>
                        <h3>{request.name}</h3>
                        <p>{request.email}</p>
                        <time dateTime={request.createdAt || undefined}>
                          {formatDate(request.createdAt)}
                        </time>
                      </div>
                    </div>

                    <div className="registration-admin__request-actions">
                      <span className={`registration-admin__status is-${request.status}`}>
                        {request.status.replace(/_/g, " ")}
                      </span>
                      {canApprove && (
                        <>
                          <button
                            type="button"
                            className="registration-admin__approve"
                            disabled={isProcessing}
                            onClick={() => handleReview(request, "approve")}
                          >
                            {isProcessing
                              ? "Working…"
                              : request.status === "invitation_failed"
                                ? "Resend setup email"
                                : "Approve"}
                          </button>
                          {request.status === "pending" && (
                            <button
                              type="button"
                              className="registration-admin__reject"
                              disabled={isProcessing}
                              onClick={() => handleReview(request, "reject")}
                            >
                              Reject
                            </button>
                          )}
                        </>
                      )}
                      {canResendSetupEmail && (
                        <button
                          type="button"
                          className="registration-admin__approve"
                          disabled={isProcessing}
                          onClick={() => handleReview(request, "resend-setup-email")}
                        >
                          {isProcessing ? "Sending…" : "Resend setup email"}
                        </button>
                      )}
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

export default AdminRegistrationRequests;
