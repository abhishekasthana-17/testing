import React, { useEffect } from "react";
import PageHelmet from "../components/PageHelmet";

function HardcodedForm() {
  useEffect(() => {
    document.title = "Hardcoded Form - Beam Wallet";
  }, []);

  return (
    <div style={{ maxWidth: 720, margin: "0 auto", padding: "2rem" }}>
      <PageHelmet title="Hardcoded Form - Beam Wallet" pageName="hardcoded-form" />
      <h1 style={{ marginBottom: "1rem" }}>Hardcoded Form</h1>
      <p>This is a placeholder page used for local testing.</p>
    </div>
  );
}

export default HardcodedForm;