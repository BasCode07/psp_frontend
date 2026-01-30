import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom"; // Import Link for Login link
import authService from "../api/authService";
import { toast } from "react-toastify";

export default function Register() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ 
    name: "", 
    email: "", 
    password: "", 
    houseNumber: "", 
    street: "", 
    state: "", 
    country: "" 
  });
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  function change(e) { 
    setForm({ ...form, [e.target.name]: e.target.value }); 
  }

  async function submit(e) {
    e.preventDefault(); 
    setError("");
    setIsSubmitting(true);

    try {
      await authService.register(form);
      toast.success("Registration successful! Please check you email")
      navigate("/login");
    } catch (err) {
      const errorMessage = err.response?.data?.error || err.message || "Registration failed. Please check your details.";
      setError(errorMessage);
      setIsSubmitting(false);
    }
  }

  return (
    <div className="d-flex justify-content-center align-items-center py-5">
      <div className="card shadow-lg border-0 rounded-4" style={{ maxWidth: 750, width: "100%" }}>
        
        {/* Card Header */}
        <div className="card-header bg-success bg-gradient text-white text-center p-4 rounded-top-4">
          <h2 className="mb-0 fw-bold">Create Your Account</h2>
          <p className="mb-0 opacity-75">All fields are required to set up your billing profile.</p>
        </div>

        <div className="card-body p-4 p-md-5">
          {error && <div className="alert alert-danger text-center">{error}</div>}

          <form onSubmit={submit}>
            {/* Section Title: User Credentials */}
            <h5 className="mb-3 text-secondary border-bottom pb-2">1. User Credentials</h5>

            <div className="row g-3 mb-4">
              {/* Name */}
              <div className="col-md-6">
                <div className="form-floating">
                  <input name="name" id="nameInput" placeholder="Full Name" className="form-control" required onChange={change} value={form.name} />
                  <label htmlFor="nameInput">Full Name</label>
                </div>
              </div>
              
              {/* Email */}
              <div className="col-md-6">
                <div className="form-floating">
                  <input name="email" id="emailInput" placeholder="Email Address" type="email" className="form-control" required onChange={change} value={form.email} />
                  <label htmlFor="emailInput">Email Address</label>
                </div>
              </div>

              {/* Password */}
              <div className="col-12">
                <div className="form-floating">
                  <input name="password" id="passwordInput" placeholder="Password" type="password" className="form-control" required onChange={change} value={form.password} />
                  <label htmlFor="passwordInput">Password</label>
                </div>
              </div>
            </div>

            {/* Section Title: Service Address */}
            <h5 className="mb-3 text-secondary border-bottom pb-2">2. Service Address</h5>

            <div className="row g-3 mb-4">
              {/* House Number */}
              <div className="col-md-3">
                <div className="form-floating">
                  <input name="houseNumber" id="houseInput" placeholder="House No" className="form-control" required onChange={change} value={form.houseNumber} />
                  <label htmlFor="houseInput">House No.</label>
                </div>
              </div>
              
              {/* Street */}
              <div className="col-md-9">
                <div className="form-floating">
                  <input name="street" id="streetInput" placeholder="Street Name" className="form-control" required onChange={change} value={form.street} />
                  <label htmlFor="streetInput">Street Name / Area</label>
                </div>
              </div>
              
              {/* State */}
              <div className="col-md-6">
                <div className="form-floating">
                  <input name="state" id="stateInput" placeholder="State/Region" className="form-control" required onChange={change} value={form.state} />
                  <label htmlFor="stateInput">State / Region</label>
                </div>
              </div>
              
              {/* Country */}
              <div className="col-md-6">
                <div className="form-floating">
                  <input name="country" id="countryInput" placeholder="Country" className="form-control" required onChange={change} value={form.country} />
                  <label htmlFor="countryInput">Country</label>
                </div>
              </div>
            </div>

            {/* Submit Button */}
            <button 
              className="btn btn-success w-100 btn-lg fw-bold shadow-sm mt-3" 
              type="submit"
              disabled={isSubmitting}
            >
              {isSubmitting ? (
                <>
                  <span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>
                  Creating Account...
                </>
              ) : (
                "Create Account"
              )}
            </button>
            
            {/* Login Link */}
            <div className="mt-4 text-center">
              <div className="text-muted small">
                Already have an account? <Link to="/login" className="fw-semibold">Log In Here</Link>
              </div>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}

