import React, { useEffect } from "react";

const clientId = import.meta.env.VITE_GOOGLE_CLIENT_ID;

function GoogleLoginButton({ onSuccess, onError }) {
  useEffect(() => {
    /* global google */
    if (window.google && clientId) {
      google.accounts.id.initialize({
        client_id: clientId,
        callback: onSuccess,
      });
      google.accounts.id.renderButton(
        document.getElementById("google-signin-btn"),
        { theme: "outline", size: "large" }
      );
    }
  }, []);

  return <div id="google-signin-btn"></div>;
}

export default GoogleLoginButton;
