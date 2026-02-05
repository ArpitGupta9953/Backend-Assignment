import { useState } from "react";
import API from "../services/api";

function Register() {
  const [msg, setMsg] = useState("");

  const register = async (e) => {
    e.preventDefault();
    try {
      const data = Object.fromEntries(new FormData(e.target));
      await API.post("/auth/register", data);
      setMsg("✅ Registered successfully");
      e.target.reset();
    } catch (err) {
      setMsg(err.response?.data?.message || " Registration failed");
    }
  };

  return (
    <div className="card">
      <h2 className="text-xl font-semibold mb-4">Register</h2>
      <form onSubmit={register} className="space-y-3">
        <input name="name" placeholder="Name" className="input" />
        <input name="email" placeholder="Email" className="input" />
        <input name="password" type="password" placeholder="Password" className="input" />
        <button className="btn-blue">Register</button>
      </form>
      {msg && <p className="mt-3 text-sm">{msg}</p>}
    </div>
  );
}

export default Register;
