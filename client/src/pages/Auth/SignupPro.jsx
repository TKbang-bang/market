import React, { useState } from "react";
import "./auth.css";
import { signup, signupPro } from "../../services/auth.service";
import { useNavigate, useParams } from "react-router-dom";

function SignupPro() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [seePassword, setSeePassword] = useState(false);
  const { code } = useParams();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const data = await signupPro(name, email, password, code);
      if (!data.ok) throw new Error(data.message);

      return navigate("/");
    } catch (error) {
      console.log(error.response ? error.response.data : error);
    }
  };

  return (
    <div className="auth">
      <form className="auth-form" onSubmit={handleSubmit}>
        <h1>Sign Up</h1>

        <article className="field_container">
          <label htmlFor="name">Name</label>
          <input
            type="text"
            id="name"
            placeholder=" "
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
        </article>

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

        <button type="submit">Sign up</button>

        <p>
          Already have an account? <a href="/login">Log in</a>
        </p>
      </form>
    </div>
  );
}

export default SignupPro;
