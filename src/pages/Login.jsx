import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom"; // Import Link for Register link
import authService from "../api/authService";
import { useAuth } from "../context/AuthContext";
import { toast } from "react-toastify";

export default function Login() {
  const navigate = useNavigate();
  const { login } = useAuth();
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false); // New state for loading indicator

  function change(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  async function submit(e) {
    e.preventDefault();
    setError("");
    setIsSubmitting(true);

    try {
      // 1. Attempt login
      await authService.login(form);

      // 2. Fetch current user
      const me = await authService.me();
      
      if (!me || !me.user) {
        setError("Failed to fetch user info after login. Please try again.");
        setIsSubmitting(false);
        return;
      }

      // 3. Set context
      login(me.user);
      toast.success(`Welcome back ${me.user.name}`)
      // 4. Redirect based on role
      if (me.user.role === "admin") {
        navigate("/admin");
      } else {
        navigate("/user");
      }

    } catch (err) {
      // Handle various error responses
      const errorMessage = err.response?.data?.error || err.message || "An unknown error occurred.";
      setError(errorMessage);
      setIsSubmitting(false);
    }
  }

  return (
    <div className="d-flex justify-content-center align-items-center py-5">
      <div className="card shadow-lg border-0 rounded-4" style={{ maxWidth: 450, width: "100%" }}>
        
        {/* Card Header/Branding */}
        <div className="card-header bg-primary bg-gradient text-white text-center p-4 rounded-top-4">
          <h2 className="mb-0 fw-bold">Welcome Back</h2>
          <p className="mb-0 opacity-75">Sign in to manage your billing account</p>
        </div>

        <div className="card-body p-4 p-md-5">
          {/* Error Alert */}
          {error && <div className="alert alert-danger text-center">{error}</div>}

          <form onSubmit={submit}>
            {/* Email Input with Floating Label */}
            <div className="form-floating mb-3">
              <input 
                name="email" 
                type="email" 
                className="form-control" 
                id="floatingEmail" 
                placeholder="name@example.com"
                required 
                onChange={change} 
                value={form.email}
              />
              <label htmlFor="floatingEmail">Email address</label>
            </div>

            {/* Password Input with Floating Label */}
            <div className="form-floating mb-4">
              <input 
                name="password" 
                type="password" 
                className="form-control" 
                id="floatingPassword" 
                placeholder="Password"
                required 
                onChange={change} 
                value={form.password}
              />
              <label htmlFor="floatingPassword">Password</label>
            </div>
            
            {/* Action Buttons */}
            <button 
              className="btn btn-primary w-100 btn-lg fw-bold shadow-sm" 
              type="submit"
              disabled={isSubmitting} // Disable button while submitting
            >
              {isSubmitting ? (
                <>
                  <span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>
                  Logging in...
                </>
              ) : (
                "Log In"
              )}
            </button>
            
            {/* Links and Footer Text */}
            <div className="mt-4 text-center">
              <Link to="/forgot-password" className="text-decoration-none d-block mb-2">
                Forgot Password?
              </Link>
              <div className="text-muted small">
                Don't have an account? <Link to="/register" className="fw-semibold">Sign Up</Link>
              </div>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}








// import React, { useState } from "react";
// import { useNavigate } from "react-router-dom";
// import authService from "../api/authService";
// import { useAuth } from "../context/AuthContext";

// export default function Login() {
//   const navigate = useNavigate();
//   const { login } = useAuth();
//   const [form, setForm] = useState({ email: "", password: "" });
//   const [error, setError] = useState("");

//   function change(e) { setForm({ ...form, [e.target.name]: e.target.value }); }


//   async function submit(e) {
//   e.preventDefault();
//   setError("");

//   try {
//     // 1. Attempt login
//     await authService.login(form);

//     // 2. Fetch current user
//     const me = await authService.me();
//       console.log(me);
      
//     if (!me || !me.user) {
//       setError("Failed to fetch user info after login");
//       return;
//     }

//     // 3. Set context
//     login(me.user);

//     // 4. Redirect based on role
//     if (me.user.role === "admin") {
//       navigate("/admin");
//     } else {
//       navigate("/user");
//     }

//   } catch (err) {
//     setError(err.response?.data?.error || err.message || "Login failed");
//   }
// }
//   return (
//     <div className="card p-4 mx-auto" style={{ maxWidth: 420 }}>
//       <h4>Login</h4>
//       {error && <div className="alert alert-danger">{error}</div>}
//       <form onSubmit={submit}>
//         <div className="mb-3">
//           <label className="form-label">Email</label>
//           <input name="email" type="email" className="form-control" required onChange={change} value={form.email}/>
//         </div>
//         <div className="mb-3">
//           <label className="form-label">Password</label>
//           <input name="password" type="password" className="form-control" required onChange={change} value={form.password}/>
//         </div>
//         <button className="btn btn-primary w-100" type="submit">Login</button>
//         <div className="mt-3 text-center">
//           <a href="/forgot-password">Forgot password?</a>
//         </div>
//       </form>
//     </div>
//   );
// }
