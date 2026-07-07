import React from "react";

const Toast = ({ message, styles }) => {
    if (!message) return null;
    console.log(message);
    const toastStyle = { ...styles.toast, whiteSpace: "normal", maxWidth: "90%", textAlign: "center", wordBreak: "break-word", lineHeight: 1.4, padding: "12px 20px", fontSize: "clamp(12px, 4vw, 14px)" };
    return <div style={toastStyle}>{message}</div>;
};

export default Toast;