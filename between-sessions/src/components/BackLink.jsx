import { Link } from "react-router";

export default function BackLink({ to = "/now", className = "" }) {
  return (
    <Link to={to} className={`text-sm text-muted underline decoration-border ${className}`}>
      ← back
    </Link>
  );
}
