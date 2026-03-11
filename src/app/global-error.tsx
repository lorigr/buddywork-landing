"use client";

import { useEffect } from "react";
import * as Sentry from "@sentry/nextjs";
import Error from "next/error";

export default function GlobalError({ error }: { error: Error }) {
  useEffect(() => {
    Sentry.captureException(error);
  }, [error]);

  return (
    <html
      style={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        height: "100vh",
      }}
    >
      <body
        style={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          height: "100vh",
          flexDirection: "column",
          width: "100%",
          margin: "auto",
          padding: "1rem",
          paddingBottom: "4rem",
          marginTop: "1rem",
        }}
      >
        <h2 style={{ color: "var(--base-content)", fontFamily: "sans-serif" }}>
          Si è verificato un errore inaspettato 😞
        </h2>
        <button
          style={{
            background: "#00b3ac",
            color: "white",
            borderRadius: "0.6rem",
            cursor: "pointer",
            textDecoration: "underline",
            border: "none",
            padding: "1rem",
            marginTop: "4rem",
          }}
          onClick={() => window.location.reload()}
        >
          Ricarica la pagina
        </button>
        <a
          href="mailto:team@welbemo.com"
          style={{
            color: "white",
            cursor: "pointer",
            textDecoration: "underline",
            padding: "1rem",
          }}
        >
          Contatta il supporto
        </a>
      </body>
    </html>
  );
}
