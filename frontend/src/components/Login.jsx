import { useState } from "react";
export default function Login({
  onLogin
}) {
  const [email, setEmail] = useState("admin@electrohub.com"),
    [password, setPassword] = useState("Admin@123"),
    [show, setShow] = useState(false),
    [error, setError] = useState("");
  const submit = e => {
    e.preventDefault();
    if (email === "admin@electrohub.com" && password === "Admin@123") {
      onLogin();
    } else setError("Invalid credentials. Please try the demo login details.");
  };
  return <div className="loginPage">
    <div className="loginVisual">
      <div className="visualTop">
        <span className="brandMark">E</span> ELECTROHUB</div>
      <div className="visualCopy">
        <span className="eyebrow">THE CONTROL CENTER</span>
        <h1>Manage smarter.<br /><em>Move faster.</em></h1>
        <p>Your complete command center for electronics, brands and inventory.</p>
        <div className="orb orb1" />
        <div className="orb orb2" />
        <div className="visualStats">
          <div><b>360°</b><small>Store visibility</small></div>
          <div><b>01</b><small>Unified workspace</small></div>
        </div>
        </div>
      </div>
      <div className="loginPanel">
        <div className="loginBox">
          <div className="mobileBrand">
            <span className="brandMark">E</span> ELECTROHUB
          </div>
            <span className="eyebrow">WELCOME BACK</span>
            <h2>Sign in to your<br />workspace</h2>
            <p className="muted">Enter your credentials to access the admin studio.</p>
            <form onSubmit={submit}>
              <label>Email address</label>
              <input type="email" value={email} onChange={e => setEmail(e.target.value)} required />
              <label>Password</label>
              <div className="passwordWrap">
                <input type={show ? "text" : "password"} value={password} onChange={e => setPassword(e.target.value)} required />
                <button type="button" className="showPass" onClick={() => setShow(!show)}>{show ? "Hide" : "Show"}</button>
              </div>
              {error && <div className="error">{error}</div>}
              <button className="primary full">Sign in <span>↗</span></button></form><div className="demoHint"><b>Demo access</b><span>admin@electrohub.com</span><span>Admin@123</span></div><small className="loginFoot">© 2026 ElectroHub · Admin workspace</small></div></div></div>;
}
