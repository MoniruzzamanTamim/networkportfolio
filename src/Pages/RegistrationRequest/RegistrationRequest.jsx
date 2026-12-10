import React, { useState } from "react";
import { Link } from "react-router-dom";
import { requestBackend } from "../../utils/backendApi";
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
    <main className="registration-request">
      <div className="registration-request__grid" aria-hidden="true" />
      <section className="registration-request__card">
        <p className="registration-request__eyebrow">Network Portfolio / Account access</p>
        <h1>Request access<span>.</span></h1>
        {submitted ? (
          <div className="registration-request__success" role="status">
            <span className="registration-request__success-mark" aria-hidden="true">✓</span>
            <h2>Request received</h2>
            <p>
              Your request is waiting for review. If it is approved, a secure email will let you
              set your password.
            </p>
            <Link to="/login">Return to login</Link>
          </div>
        ) : (
          <>
            <p className="registration-request__intro">
              Share your name and email. The account is created only after approval.
            </p>
            {error && <p className="registration-request__error" role="alert">{error}</p>}

            <form onSubmit={handleSubmit}>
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

              <p className="registration-request__privacy">
                Password is set after approval using Firebase’s secure email link. It is never
                stored with this request.
              </p>

              <button type="submit" disabled={isSubmitting}>
                {isSubmitting ? "Sending request…" : "Submit access request"}
                {!isSubmitting && <span aria-hidden="true">-&gt;</span>}
              </button>
            </form>

            <p className="registration-request__login">
              Already approved? <Link to="/login">Sign in</Link>
            </p>
          </>
        )}
      </section>
    </main>
  );
};

export default RegistrationRequest;
