import { useState, useEffect } from "react";
import "./darktoggle.css";

export default function DarkToggle() {
  const [dark, setDark] = useState(false);

  useEffect(() => {
    if (dark) {
      document.body.classList.add("dark");
    } else {
      document.body.classList.remove("dark");
    }
  }, [dark]);

  return (
    <button
      className="dark-toggle"
      onClick={() => setDark(!dark)}
    >
      {dark ? "🌙" : "☀️"}
    </button>
  );
}
