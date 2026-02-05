import { useState } from "react";
import API from "../services/api";

function Login() {
  const [msg, setMsg] = useState("");

  const login = async (e) => {
    e.preventDefault();
    try {
      const data = Object.fromEntries(new FormData(e.target));
      const res = await API.post("/auth/login", data);
      localStorage.setItem("token", res.data.token);
      window.location.reload();
    } catch (err) {
      setMsg(err.response?.data?.message || " Login failed");
    }
  };

  return (
    <div className="card">
      <h2 className="text-xl font-semibold mb-4">Login</h2>
      <form onSubmit={login} className="space-y-3">
        <input name="email" placeholder="Email" className="input" />
        <input name="password" type="password" placeholder="Password" className="input" />
        <button className="btn-green">Login</button>
      </form>
      {msg && <p className="mt-3 text-sm">{msg}</p>}
    </div>
  );
}

export default Login;
