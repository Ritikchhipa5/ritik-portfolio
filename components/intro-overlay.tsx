import { LOGO_PATH } from "@/components/logo";

// Logo intro: the signature draws in the centre of a white screen, then
// glides to the header corner and the page shows. Pure CSS (see globals.css,
// "Logo intro"), so it starts on first paint without waiting for JavaScript.
// It plays once per visit: a script in app/layout.tsx sets
// <html data-intro-seen> on later page loads, which hides it.
export default function IntroOverlay() {
  return (
    <div className="intro-overlay" aria-hidden="true">
      <svg
        className="intro-logo"
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 126 26"
        width="126"
        height="26"
      >
        <path
          d={LOGO_PATH}
          pathLength={1}
          stroke="currentColor"
          strokeWidth={0.8}
          className="intro-logo-path"
        />
      </svg>
    </div>
  );
}
