import React from "react";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";


const OrderSuccess = ({ onContinue, dark }) => {
    const styles = {
        container: {
            maxWidth: 500, margin: "60px auto", textAlign: "center",
            background: dark ? "rgba(22, 27, 34, 0.9)" : "rgba(255, 255, 255, 0.95)",
            backdropFilter: "blur(12px)", borderRadius: 40, padding: 48,
        },
        icon: { fontSize: 80, color: "#3cb371", marginBottom: 24 },
        title: { fontSize: 32, fontWeight: 800, marginBottom: 12 },
        msg: { fontSize: 16, color: "#8ba888", marginBottom: 32 },
        btn: {
            padding: "14px 32px", background: "linear-gradient(135deg, #2e8b57, #3cb371)",
            color: "#fff", border: "none", borderRadius: 40, fontSize: 16, fontWeight: 700, cursor: "pointer",
        },
    };
    return (
        <div style={styles.container}>
            <CheckCircleIcon style={styles.icon} />
            <div style={styles.title}>Payment Successful!</div>
            <div style={styles.msg}>Your order has been placed. You will receive a confirmation email shortly.</div>
            <button style={styles.btn} onClick={onContinue}>Continue Shopping →</button>
        </div>
    );
};

export default OrderSuccess;