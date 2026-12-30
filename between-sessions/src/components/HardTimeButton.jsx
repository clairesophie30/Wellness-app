import { useLocation, useNavigate } from "react-router";

/** Floating button on every screen except the "hard time" screens themselves. */
export default function HardTimeButton() {
  const navigate = useNavigate();
  const { pathname } = useLocation();
  if (pathname.startsWith("/now")) return null;

  return (
    <button
      type="button"
      onClick={() => navigate("/now")}
      className="fixed bottom-20 left-1/2 z-40 -translate-x-1/2 whitespace-nowrap rounded-full border border-warm/40 bg-warm/15 px-6 py-3 text-sm font-medium text-warm backdrop-blur active:scale-95 touch-manipulation"
    >
      I'm having a hard time
    </button>
  );
}
