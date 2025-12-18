import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    const user = JSON.parse(localStorage.getItem("user"));

    if (!user || user.email !== email || user.password !== password) {
      alert("Invalid credentials");
      return;
    }
    navigate("/profile");
  };

  return (
    <div className="col-md-6 mx-auto">
      <h3>Login</h3>
      <form onSubmit={handleLogin}>
        <input className="form-control mb-2" placeholder="Email" required
          onChange={(e) => setEmail(e.target.value)} />
        <input type="password" className="form-control mb-2" placeholder="Password" required
          onChange={(e) => setPassword(e.target.value)} />
        <button className="btn btn-success w-100">Login</button>
      </form>
    </div>
  );
}

export default Login;
