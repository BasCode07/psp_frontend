import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import authService from "../../api/authService";
import { toast } from "react-toastify";

export default function NavBar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [showOffcanvas, setShowOffcanvas] = useState(false);

  async function handleLogout() {
    try { await authService.logout(); } catch {}
    logout();
    navigate("/");
     toast.warning("Logged out successful")
    setShowOffcanvas(false);
  }

  // Helper to get initials (e.g., "John Doe" -> "J")
  const getInitials = (name) => name ? name.charAt(0).toUpperCase() : "U";

  return (
    <>
      {/* Navbar: Sticky with a 'glass' effect */}
      <nav 
        className="navbar navbar-expand-lg navbar-light fixed-top border-bottom"
        style={{ backgroundColor: "rgba(255, 255, 255, 0.9)", backdropFilter: "blur(10px)" }}
      >
        <div className="container">
          <Link className="navbar-brand fw-bolder fs-4 text-primary" to="/">
            PSP Billing
          </Link>

          {/* Toggler (Mobile) */}
          <button
            className="navbar-toggler border-0 shadow-none p-0"
            type="button"
            onClick={() => setShowOffcanvas(true)}
          >
            <span className="navbar-toggler-icon"></span>
          </button>

          {/* DESKTOP MENU (Hidden on mobile) */}
          <div className="collapse navbar-collapse">
            <ul className="navbar-nav ms-auto align-items-center gap-4 fw-medium">
              <li className="nav-item"><Link className="nav-link" to="/services">Services</Link></li>
              <li className="nav-item"><Link className="nav-link" to="/info">Info</Link></li>

              {/* Guest View */}
              {!user && (
                <div className="d-flex gap-2">
                  <Link className="btn btn-sm btn-outline-dark px-3 rounded-pill" to="/login">Login</Link>
                  <Link className="btn btn-sm btn-primary px-3 rounded-pill shadow-sm" to="/register">Register</Link>
                </div>
              )}

              {/* Logged In View (Dropdown) */}
              {user && (
                <li className="nav-item dropdown">
                  <a 
                    className="nav-link dropdown-toggle d-flex align-items-center gap-2" 
                    href="#" 
                    role="button" 
                    data-bs-toggle="dropdown" 
                    aria-expanded="false"
                  >
                    <div 
                      className="bg-primary text-white rounded-circle d-flex justify-content-center align-items-center"
                      style={{ width: "32px", height: "32px", fontSize: "14px" }}
                    >
                      {getInitials(user.name)}
                    </div>
                    <span>{user.name.split(" ")[0]}</span>
                  </a>
                  <ul className="dropdown-menu dropdown-menu-end border-0 shadow-lg p-2 rounded-3 mt-2">
                    <li><Link className="dropdown-item rounded-2" to="/user">Dashboard</Link></li>
                    {user.role === "admin" && (
                       <li><Link className="dropdown-item rounded-2 text-warning" to="/admin">Admin Panel</Link></li>
                    )}
                    <li><hr className="dropdown-divider" /></li>
                    <li>
                      <button className="dropdown-item rounded-2 text-danger" onClick={handleLogout}>
                        Logout
                      </button>
                    </li>
                  </ul>
                </li>
              )}
            </ul>
          </div>
        </div>
      </nav>

      {/* Spacer to prevent content from hiding behind fixed navbar */}
      <div style={{ height: "70px" }}></div>

      {/* MOBILE OFFCANVAS (Bootstrap 5 Standard) */}
      <div 
        className={`offcanvas offcanvas-end ${showOffcanvas ? "show" : ""}`} 
        tabIndex="-1" 
        style={{ visibility: showOffcanvas ? "visible" : "hidden" }}
      >
        <div className="offcanvas-header border-bottom">
          <h5 className="offcanvas-title fw-bold text-primary">PSP Billing</h5>
          <button 
            type="button" 
            className="btn-close text-reset" 
            onClick={() => setShowOffcanvas(false)}
          ></button>
        </div>
        
        <div className="offcanvas-body d-flex flex-column">
          <div className="mb-4">
            <Link className="nav-link fs-5 mb-3 fw-medium" to="/services" onClick={() => setShowOffcanvas(false)}>Services</Link>
            <Link className="nav-link fs-5 mb-3 fw-medium" to="/info" onClick={() => setShowOffcanvas(false)}>Info</Link>
          </div>

          <div className="mt-auto">
            {!user ? (
              <div className="d-grid gap-2">
                <Link className="btn btn-outline-dark btn-lg" to="/login" onClick={() => setShowOffcanvas(false)}>Login</Link>
                <Link className="btn btn-primary btn-lg" to="/register" onClick={() => setShowOffcanvas(false)}>Register</Link>
              </div>
            ) : (
              <div>
                <div className="d-flex align-items-center gap-3 mb-4 p-3 bg-light rounded-3">
                  <div 
                    className="bg-primary text-white rounded-circle d-flex justify-content-center align-items-center fs-4"
                    style={{ width: "50px", height: "50px" }}
                  >
                    {getInitials(user.name)}
                  </div>
                  <div>
                    <h6 className="m-0 fw-bold">{user.name}</h6>
                    <small className="text-muted">{user.email}</small>
                  </div>
                </div>

                <div className="d-grid gap-2">
                  <Link className="btn btn-outline-secondary" to="/user" onClick={() => setShowOffcanvas(false)}>Dashboard</Link>
                  {user.role === "admin" && (
                    <Link className="btn btn-warning" to="/admin" onClick={() => setShowOffcanvas(false)}>Admin Panel</Link>
                  )}
                  <button className="btn btn-danger" onClick={handleLogout}>Logout</button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Backdrop for Mobile */}
      {showOffcanvas && (
        <div 
          className="offcanvas-backdrop fade show" 
          onClick={() => setShowOffcanvas(false)}
        ></div>
      )}
    </>
  );
}
