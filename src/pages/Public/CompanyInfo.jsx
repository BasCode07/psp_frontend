import React, { useEffect, useState } from "react";
import publicService from "../../api/publicService";

export default function CompanyInfo() {
  const [info, setInfo] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      try {
        const res = await publicService.info();
        setInfo(res);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  if (loading) {
    return (
      <div className="d-flex justify-content-center align-items-center py-5">
        <div className="spinner-border text-primary" role="status">
          <span className="visually-hidden">Loading company information...</span>
        </div>
      </div>
    );
  }

  if (!info) {
    return (
      <div className="alert alert-danger text-center mx-auto mt-5" style={{ maxWidth: '600px' }}>
        <h4 className="alert-heading">Information Unavailable</h4>
        <p className="mb-0">Could not retrieve company details at this time.</p>
      </div>
    );
  }

  // Fallback values if the API returns null/undefined for certain fields
  const companyName = info.company || "PSP Billing Solutions";
  const contactEmail = info.contact?.email || "support@psp.com";
  const contactPhone = info.contact?.phone || "+123 456 7890";
  const companyDescription = info.description || "A dedicated provider of essential public services and billing management.";
  const companyMessage = info.message || "We are committed to serving our community with reliable utility services.";

  return (
    <div className="container py-5">
      <div className="row justify-content-center">
        <div className="col-lg-8">

          {/* Header Section */}
          <div className="text-center mb-5">
            <h1 className="fw-bolder text-primary">{companyName}</h1>
            <p className="lead text-muted">{companyDescription}</p>
          </div>

          {/* Main Info Card */}
          <div className="card shadow-lg border-0 rounded-4 mb-4">
            <div className="card-body p-5">
              
              {/* Motto/Message */}
              <blockquote className="blockquote text-center mb-4 p-3 bg-light rounded-3 border-start border-5 border-primary">
                <p className="mb-0 fs-5 text-dark">"{companyMessage}"</p>
                <footer className="blockquote-footer mt-2">Our Core Value</footer>
              </blockquote>
              
              <hr className="my-4" />

              {/* Contact Details Grid */}
              <h5 className="fw-bold text-uppercase text-secondary mb-4">Connect With Us</h5>
              <div className="row g-4">
                
                {/* Email Card */}
                <div className="col-md-6">
                  <div className="p-3 border rounded-3 text-center bg-white h-100">
                    <h3 className="text-primary mb-2">📧</h3>
                    <p className="fw-semibold mb-1">Email Support</p>
                    <a href={`mailto:${contactEmail}`} className="text-decoration-none">{contactEmail}</a>
                  </div>
                </div>

                {/* Phone Card */}
                <div className="col-md-6">
                  <div className="p-3 border rounded-3 text-center bg-white h-100">
                    <h3 className="text-success mb-2">📞</h3>
                    <p className="fw-semibold mb-1">Customer Hotline</p>
                    <a href={`tel:${contactPhone}`} className="text-decoration-none">{contactPhone}</a>
                  </div>
                </div>
              </div>

              {/* Optional: Location/Office Hours */}
              <div className="text-center mt-5">
                <small className="text-muted">Office Hours: Mon - Fri, 9:00 AM to 5:00 PM</small>
              </div>

            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
