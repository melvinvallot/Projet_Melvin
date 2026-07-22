import { useState, useEffect } from "react";

export function Timer() {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const interval = setInterval(() => {
      setTime(new Date());
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div
      style={{
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "12px 24px",
        backgroundColor: "#1e1e1e",
        color: "#bc1520",
        fontFamily: "Courier New, Courier, monospace",
        fontSize: "2rem",
        fontWeight: "bold",
        borderRadius: "8px",
        boxShadow: "0 4px 12px rgba(0, 0, 0, 0.15)",
        letterSpacing: "2px",
      }}
    >
      {time.toLocaleTimeString()}
    </div>
  );
}
