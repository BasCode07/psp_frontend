import React from "react";
import { useAuth } from "../../context/AuthContext";
import { useNavigate } from "react-router-dom";

export default function UserDashboard() {
  const { user } = useAuth();
  const navigate = useNavigate();

  if (!user) return (
    <div className="d-flex justify-content-center align-items-center vh-100">
      <div className="spinner-border text-primary" role="status">
        <span className="visually-hidden">Loading...</span>
      </div>
    </div>
  );

  // Helper to get initials
  const getInitials = (name) => name ? name.charAt(0).toUpperCase() : "U";

  return (
    <div className="container py-5">
      <div className="card border-0 shadow-lg overflow-hidden rounded-4">
        
        {/* Header Section with Gradient */}
        <div className="bg-primary bg-gradient p-4 text-white d-flex align-items-center flex-column flex-sm-row gap-3">
          <div 
            className="d-flex justify-content-center align-items-center bg-white text-primary rounded-circle shadow-sm fw-bold fs-2"
            style={{ width: "80px", height: "80px" }}
          >
            {getInitials(user.name)}
          </div>
          <div className="text-center text-sm-start">
            <h2 className="mb-0 fw-bold">{user.name}</h2>
            <p className="mb-0 opacity-75">{user.email}</p>
          </div>
          <div className="ms-sm-auto mt-3 mt-sm-0">
             <button 
              className="btn btn-light text-primary fw-semibold px-4 shadow-sm"
              onClick={() => navigate("/user/my-payments")}
            >
              View History
            </button>
          </div>
        </div>

        <div className="card-body p-4">
          <div className="row g-4">
            
            {/* Left Column: Account & Address */}
            <div className="col-12 col-md-8">
              <h5 className="text-muted text-uppercase fs-7 fw-bold mb-3">Account Details</h5>
              
              <div className="row g-3 mb-4">
                <div className="col-sm-6">
                  <div className="p-3 bg-light rounded-3 border">
                    <small className="text-muted d-block">Account Number</small>
                    <span className="fw-semibold fs-5">{user.account}</span>
                  </div>
                </div>
                <div className="col-sm-6">
                  <div className="p-3 bg-light rounded-3 border">
                    <small className="text-muted d-block">Customer Type</small>
                    <span className="fw-semibold fs-5">Residential</span> {/* Example Placeholder */}
                  </div>
                </div>
              </div>

              <h5 className="text-muted text-uppercase fs-7 fw-bold mb-3">Service Address</h5>
              <div className="p-3 border rounded-3">
                <p className="mb-1 fw-medium">{user.houseNumber}, {user.street}</p>
                <p className="mb-0 text-muted">{user.state}, {user.country}</p>
              </div>
            </div>

            {/* Right Column: Financial Status */}
            <div className="col-12 col-md-4">
              <div className="card h-100 border-primary border-opacity-25 bg-primary bg-opacity-10">
                <div className="card-body d-flex flex-column justify-content-center text-center p-4">
                  <h6 className="text-primary fw-bold text-uppercase mb-3">Outstanding Balance</h6>
                  <h1 className="display-5 fw-bold text-dark mb-2">
                    ₦{Number(user.outstanding).toLocaleString()}
                  </h1>
                  <p className="text-muted small mb-4">Due immediately</p>
                  
                  <button 
                    className="btn btn-primary w-100 py-2 shadow-sm"
                    onClick={() => navigate("/user/my-payments")}
                  >
                    Pay Now
                  </button>
                </div>
              </div>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
}

