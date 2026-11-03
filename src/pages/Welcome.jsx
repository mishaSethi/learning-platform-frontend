import logo from "../assets/logo.png";

export default function Welcome({ onGetStarted, onLogin }) {
  return (
    <div className="welcome">
      <img className="welcome-logo" src={logo} alt="Himalayan & Skies" />
      <span className="badge">🏔️ Start your journey</span>
      <h1>
        Welcome to <span className="highlight">Himalayan &amp; Skies</span>
      </h1>
      <p>
        Learn something new every day — one step at a time, like climbing a
        mountain.
      </p>
      <div className="welcome-buttons">
        <button onClick={onGetStarted}>Get started →</button>
        <button className="secondary" onClick={onLogin}>
          Log in
        </button>
      </div>
    </div>
  );
}
