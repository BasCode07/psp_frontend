import { Link } from "react-router-dom";
import "./Footer.css";

export default function Footer() {
  return (
    <footer className="footer text-white mt-5">
      <div className="container py-4">
        <div className="row">

          <div className="col-md-4 mb-3">
            <h5 className="fw-bold">PSP Billing</h5>
            <p className="small">
              Secure and simple billing for your community — reliable, fast and transparent.
            </p>
          </div>

          <div className="col-md-4 mb-3">
            <h6 className="fw-bold">Quick Links</h6>
            <ul className="list-unstyled small">
              <li><Link to="/services" className="footer-link">Services</Link></li>
              <li><Link to="/info" className="footer-link">Info</Link></li>
              <li><Link to="/login" className="footer-link">Login</Link></li>
            </ul>
          </div>

          <div className="col-md-4">
            <h6 className="fw-bold">Contact</h6>
            <p className="small mb-1">Support: support@pspbilling.com</p>
            <p className="small mb-0">© {new Date().getFullYear()} PSP Billing</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
