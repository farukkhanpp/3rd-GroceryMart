import React, { useState } from "react";
import LockIcon from "@mui/icons-material/Lock";




const PaymentPage = ({ total, onSuccess, onBack, dark }) => {

    const [paymentMethod, setPaymentMethod] = useState("card");
    const [cardNumber, setCardNumber] = useState("");
    const [expiry, setExpiry] = useState("");
    const [cvv, setCvv] = useState("");
    const [upiId, setUpiId] = useState("");
    const [processing, setProcessing] = useState(false);


    const handlePayment = () => {
        if (paymentMethod === "card") {
            if (!cardNumber || !expiry || !cvv) {
                alert("Please fill all card details");
                return;
            }
            if (cardNumber.replace(/\s/g, "").length !== 16) {
                alert("Invalid card number");
                return;
            }
        } else if (paymentMethod === "upi") {
            if (!upiId || !upiId.includes("@")) {
                alert("Please enter a valid UPI ID (e.g., name@bank)");
                return;
            }
        }
        setProcessing(true);
        setTimeout(() => {
            setProcessing(false);
            onSuccess();
        }, 2000);
    };

    const formatCardNumber = (value) => {
        const v = value.replace(/\s/g, "").replace(/\D/g, "").slice(0, 16);
        return v.replace(/(\d{4})/g, "$1 ").trim();
    };

    const formatExpiry = (value) => {
        const v = value.replace(/\D/g, "").slice(0, 4);
        if (v.length >= 3) return `${v.slice(0, 2)}/${v.slice(2)}`;
        return v;
    };

    const styles = {
        container: {
            maxWidth: 500, margin: "40px auto", background: dark ? "rgba(22, 27, 34, 0.9)" : "rgba(255, 255, 255, 0.95)",
            backdropFilter: "blur(12px)", borderRadius: 28, padding: 32, boxShadow: dark ? "0 20px 40px rgba(0,0,0,0.4)" : "0 20px 40px rgba(0,0,0,0.1)",
        },
        title: { fontSize: 28, fontWeight: 800, marginBottom: 24, display: "flex", alignItems: "center", gap: 12 },
        methodGroup: { display: "flex", gap: 16, marginBottom: 32, flexWrap: "wrap" },
        methodBtn: (active) => ({
            flex: 1, padding: "12px 16px", background: active ? (dark ? "#2d553b" : "#e0f3dc") : (dark ? "#262e2a" : "#fafef7"),
            border: active ? "2px solid #3f9e63" : dark ? "1px solid #4b6e47" : "1px solid #bcddaf", borderRadius: 40,
            cursor: "pointer", textAlign: "center", fontWeight: 600, color: active ? "#f5a623" : dark ? "#cddfc5" : "#416d34",
            transition: "all 0.2s",
        }),
        inputGroup: { marginBottom: 20 },
        label: { display: "block", marginBottom: 8, fontSize: 14, fontWeight: 600, color: dark ? "#c0d4b8" : "#4a6e3a" },
        input: {
            width: "100%", padding: "14px 18px", border: dark ? "1px solid #3a4a3a" : "1px solid #cfdec9",
            background: dark ? "rgba(30,35,45,0.9)" : "#ffffff", color: dark ? "#f0f7ea" : "#1f3b1a",
            borderRadius: 30, fontSize: 14, outline: "none", transition: "all 0.2s",
        },
        totalBox: {
            background: dark ? "rgba(0,0,0,0.3)" : "rgba(210,230,200,0.4)", padding: 16, borderRadius: 30,
            margin: "24px 0", display: "flex", justifyContent: "space-between", alignItems: "center",
        },
        payBtn: {
            width: "100%", padding: "16px", background: "linear-gradient(135deg, #2e8b57, #3cb371)", color: "#fff",
            border: "none", borderRadius: 40, fontSize: 16, fontWeight: 800, cursor: "pointer",
        },
        backBtn: {
            width: "100%", padding: "12px", background: "transparent", border: `1px solid ${dark ? "#4b6e47" : "#bcddaf"}`,
            borderRadius: 40, marginTop: 12, cursor: "pointer", color: dark ? "#cddfc5" : "#416d34", fontWeight: 600,
        },
    };

    return (
        <div style={styles.container}>
            <div style={styles.title}><LockIcon style={{ color: "#3cb371" }} /> Secure Payment</div>
            <div style={styles.methodGroup}>
                {["card", "upi", "netbanking"].map(method => (
                    <div key={method} style={styles.methodBtn(paymentMethod === method)} onClick={() => setPaymentMethod(method)}>
                        {method === "card" && "💳 Card"}
                        {method === "upi" && "📱 UPI"}
                        {method === "netbanking" && "🏦 Net Banking"}
                    </div>
                ))}
            </div>

            {paymentMethod === "card" && (
                <>
                    <div style={styles.inputGroup}>
                        <div style={styles.label}>Card Number</div>
                        <input type="text" style={styles.input} placeholder="1234 5678 9012 3456" value={cardNumber} onChange={e => setCardNumber(formatCardNumber(e.target.value))} maxLength="19" />
                    </div>
                    <div style={{ display: "flex", gap: 16 }}>
                        <div style={{ flex: 1, ...styles.inputGroup }}>
                            <div style={styles.label}>Expiry (MM/YY)</div>
                            <input type="text" style={styles.input} placeholder="MM/YY" value={expiry} onChange={e => setExpiry(formatExpiry(e.target.value))} maxLength="5" />
                        </div>
                        <div style={{ flex: 1, ...styles.inputGroup }}>
                            <div style={styles.label}>CVV</div>
                            <input type="password" style={styles.input} placeholder="123" value={cvv} onChange={e => setCvv(e.target.value.replace(/\D/g, "").slice(0, 3))} maxLength="3" />
                        </div>
                    </div>
                </>
            )}

            {paymentMethod === "upi" && (
                <div style={styles.inputGroup}>
                    <div style={styles.label}>UPI ID</div>
                    <input type="text" style={styles.input} placeholder="username@bank" value={upiId} onChange={e => setUpiId(e.target.value)} />
                </div>
            )}

            {paymentMethod === "netbanking" && (
                <div style={styles.inputGroup}>
                    <div style={styles.label}>Select Bank</div>
                    <select style={styles.input}>
                        <option>State Bank of India</option>
                        <option>HDFC Bank</option>
                        <option>ICICI Bank</option>
                        <option>Axis Bank</option>
                    </select>
                </div>
            )}

            <div style={styles.totalBox}>
                <span style={{ fontWeight: 600 }}>Total Amount</span>
                <span style={{ fontSize: 28, fontWeight: 800, color: "#46b374" }}>₹{total.toFixed(2)}</span>
            </div>

            <button style={styles.payBtn} onClick={handlePayment} disabled={processing}>
                {processing ? "Processing..." : "Pay Now"}
            </button>
            <button style={styles.backBtn} onClick={onBack}>← Back to Cart</button>
        </div>
    );
};

export default PaymentPage;