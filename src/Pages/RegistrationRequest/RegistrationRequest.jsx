import React, { useState } from "react";
import { Link } from "react-router-dom";
import { requestBackend } from "../../utils/backendApi";
import profileImage from "../../assets/Image/me-1.jpg";
import "../Login/Login.css";
import "./RegistrationRequest.css";

const RegistrationRequest = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");
    setIsSubmitting(true);

    try {
      await requestBackend("/api/registration-requests", {
        method: "POST",
        body: { name, email },
      });
      setSubmitted(true);
    } catch (requestError) {
      setError(requestError.message);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <main className="login-page registration-page">
      <div className="login-shell registration-shell">
        <section className="login-card registration-card">
          <div className="login-card__eyebrow">
            Network Portfolio / Private access
          </div>
          <h1>
            Request<br /> access<span>.</span>
          </h1>

          {submitted ? (
            <div className="registration-request__success" role="status">
              <span aria-hidden="true">✓</span>
              <h2>Request received</h2>
              <p>
                Your request is waiting for review. If it is approved, a secure
                email will let you set your password.
              </p>
              <Link to="/login">Return to login</Link>
            </div>
          ) : (
            <>
              <p className="login-subtitle registration-request__subtitle">
                Share your name and email to request access to your premium
                network workspace.
              </p>

              {error && (
                <div className="login-error" role="alert">
                  {error}
                </div>
              )}

              <form onSubmit={handleSubmit}>
                <div className="login-group">
                  <label htmlFor="registration-name">Full name</label>
                  <input
                    id="registration-name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    maxLength={80}
                    value={name}
                    onChange={(event) => setName(event.target.value)}
                    required
                  />
                </div>

                <div className="login-group">
                  <label htmlFor="registration-email">Email address</label>
                  <input
                    id="registration-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    maxLength={254}
                    value={email}
                    onChange={(event) => setEmail(event.target.value)}
                    required
                  />
                </div>

                <p className="registration-request__privacy">
                  Your account is created only after approval. Set your
                  password securely through Firebase’s email link.
                </p>

                <button
                  type="submit"
                  className="login-button"
                  disabled={isSubmitting}
                >
                  <span>
                    {isSubmitting ? "Sending request..." : "Request access"}
                  </span>
                  {!isSubmitting && (
                    <span className="login-button__arrow" aria-hidden="true">
                      -&gt;
                    </span>
                  )}
                </button>
              </form>

              <p className="login-access-link">
                Already approved? <Link to="/login">Sign in</Link>
              </p>

              <div className="login-footer-note">
                <span className="login-footer-note__dot" />
                Your request is protected and reviewed before account setup.
              </div>
            </>
          )}
        </section>

        <aside className="login-showcase">
          <div className="showcase-topline">
            <span>01 / 04</span>
            <span className="showcase-live"><i /> Online</span>
          </div>
          <div className="showcase-image-wrap">
            <img
              src={profileImage}
              alt="Network portfolio owner"
              className="showcase-image"
            />
            <div className="showcase-image-label">Network operator</div>
          </div>
          <div className="showcase-content">
            <p className="showcase-kicker">Built for real networks</p>
            <h2>Read the signal.<br /><em>Move with clarity.</em></h2>
            <p className="showcase-description">
              A focused toolkit for ISP intelligence, diagnostics, speed
              testing, and infrastructure work.
            </p>
            <div className="showcase-stats">
              <div><strong>06</strong><span>Tools</span></div>
              <div><strong>24/7</strong><span>Access</span></div>
              <div><strong>PRO</strong><span>Workspace</span></div>
            </div>
          </div>
        </aside>
      </div>
    </main>
  );
};

export default RegistrationRequest;
