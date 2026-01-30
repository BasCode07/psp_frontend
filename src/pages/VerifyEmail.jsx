import React, {useEffect, useState} from "react";
import { useParams, useNavigate } from "react-router-dom";
import api from "../api/apiService";

export default function VerifyEmail(){
  const { token } = useParams();
  const [msg,setMsg] = useState("Verifying...");
  const navigate = useNavigate();

  useEffect(()=>{
    (async ()=>{
      try {
        await api.request(`/api/public/verify-email/${token}`);
        setMsg("Email verified. Redirecting to login...");
        setTimeout(()=> navigate("/login"), 2000);
      } catch (err) {
        setMsg(err.message || "Verification failed");
      }
    })()
  },[token]);

  return <div className="card p-4 mx-auto" style={{ maxWidth: 640 }}>{msg}</div>;
}
