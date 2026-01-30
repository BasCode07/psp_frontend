import React, {useState} from "react";
import { useParams, useNavigate } from "react-router-dom";
import authService from "../api/authService";

export default function ResetPassword(){
  const { token } = useParams();
  const navigate = useNavigate();
  const [password,setPassword] = useState("");
  const [msg,setMsg] = useState("");

  async function submit(e){
    e.preventDefault(); setMsg("");
    try {
      await authService.resetPassword(token, password);
      setMsg("Password updated. Redirecting to login...");
      setTimeout(()=>navigate("/login"),1500);
    } catch (err) {
      setMsg(err.message || "Reset failed");
    }
  }

  return (
    <div className="card p-4 mx-auto" style={{ maxWidth: 540 }}>
      <h4>Reset Password</h4>
      {msg && <div className="alert alert-info">{msg}</div>}
      <form onSubmit={submit}>
        <div className="mb-3">
          <input type="password" value={password} onChange={e=>setPassword(e.target.value)} placeholder="New password" required className="form-control" />
        </div>
        <button className="btn btn-primary w-100">Save Password</button>
      </form>
    </div>
  );
}
