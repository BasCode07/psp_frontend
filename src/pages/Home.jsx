import React from "react";
import { Link } from "react-router-dom";
import homeIllustration from "../assets/home-illustration.svg";

export default function Home() {
  return (
    <section
      className="home-hero bg-light d-flex align-items-center"
      aria-labelledby="hero-heading"
    >
      <div className="container">
        <div className="row align-items-center">
          {/* Left: Text */}
          <div className="col-lg-6 text-center text-lg-start mb-5 mb-lg-0">
            <h1
              id="hero-heading"
              className="display-4 fw-bold text-primary mb-3"
            >
              PSP Billing
            </h1>
            <p className="lead mb-4 text-secondary">
              Pay your waste collection bills easily and securely. Manage your
              payments, view history, and stay up to date with our services.
            </p>

            {/* CTA Buttons */}
            <div className="d-flex flex-wrap gap-2 justify-content-center justify-content-lg-start">
              <Link
                className="btn btn-primary btn-lg shadow-sm"
                to="/register"
                aria-label="Create a new account"
              >
                Create Account
              </Link>
              <Link
                className="btn btn-outline-primary btn-lg"
                to="/services"
                aria-label="View available services"
              >
                View Services
              </Link>
            </div>
          </div>

          {/* Right: Illustration */}
          <div className="col-lg-6 text-center">
            <img
              src={homeIllustration}
              alt="Illustration showing online billing and payments"
              className="img-fluid animate__animated animate__fadeInRight"
              style={{ maxHeight: "420px" }}
            />
          </div>
        </div>
      </div>
    </section>
  );
}

