import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <section className="page-hero section" style={{ textAlign: "center" }}>
      <div className="container">
        <span className="eyebrow" style={{ justifyContent: "center" }}>404</span>
        <h1 style={{ marginTop: "0.75rem" }}>This table isn't set</h1>
        <p style={{ color: "var(--text-secondary)", marginTop: "0.75rem" }}>
          The page you're looking for doesn't exist.
        </p>
        <Link to="/" className="btn btn-primary" style={{ marginTop: "2rem" }}>
          Back to Home
        </Link>
      </div>
    </section>
  );
}
