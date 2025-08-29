import React, { useState } from "react";
import { login } from "../../services/auth.service";
import { useNavigate } from "react-router-dom";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [seePassword, setSeePassword] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const data = await login(email, password);
      if (!data.ok) throw new Error(data.message);

      return navigate("/");
    } catch (error) {
      console.log(error.response ? error.response.data : error);
    }
  };

  return (
    <div className="auth">
      <form className="auth-form" onSubmit={handleSubmit}>
        <h1>Log in</h1>

        <article className="field_container">
          <label htmlFor="email">Email</label>
          <input
            type="email"
            id="email"
            placeholder=" "
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </article>

        <article className="field_container">
          <label htmlFor="password">Password</label>
          <input
            type={seePassword ? "text" : "password"}
            id="password"
            placeholder=" "
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
          <span onClick={() => setSeePassword(!seePassword)} className="show">
            {seePassword ? "Hide" : "Show"}
          </span>
        </article>

        <button type="submit">Log in</button>

        <p>
          Don't have an account? <a href="/signup">Sign up</a>
        </p>
      </form>
    </div>
  );
}

export default Login;
