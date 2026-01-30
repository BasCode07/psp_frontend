import React, {useState} from "react";
import authService from "../api/authService";

export default function ForgotPassword(){
  const [email,setEmail] = useState("");
  const [msg,setMsg] = useState("");

  async function submit(e){
    e.preventDefault(); setMsg("");
    try {
      const res = await authService.forgotPassword(email);
      setMsg(res.message || "If email exists, reset link sent.");
    } catch (err) {
      setMsg(err.message || "Error sending email");
    }
  }

  return (
    <div className="card p-4 mx-auto" style={{ maxWidth: 540 }}>
      <h4>Forgot Password</h4>
      {msg && <div className="alert alert-info">{msg}</div>}
      <form onSubmit={submit}>
        <div className="mb-3">
          <input type="email" value={email} onChange={e=>setEmail(e.target.value)} placeholder="Email" required className="form-control" />
        </div>
        <button className="btn btn-primary w-100">Send Reset Link</button>
      </form>
    </div>
  );
}
