import React from "react";
import { COUPONS } from "../data/coupons";



const OrderSummary = ({ subtotal, discount, total, coupon, setCoupon, onCheckout, styles }) => {
    return (
        <div className="order-summary" style={styles.orderSummary}>
            <div style={styles.summaryTitle}>Order Summary</div>
            <div style={styles.couponSection}>
                <div style={styles.couponLabel}>🎟️ Apply Coupon</div>
                <div style={styles.couponBtns}>
                    {Object.entries(COUPONS).map(([code, info]) => (
                        <button key={code} style={styles.couponBtn(coupon === code)} onClick={() => setCoupon(coupon === code ? null : code)}>
                            {code} • {info.label}
                        </button>
                    ))}
                </div>
            </div>
            <div style={styles.divider} />
            <div style={styles.summaryRow}><span style={styles.summaryLabel}>Subtotal</span><span style={styles.summaryValue}>₹{subtotal}</span></div>
            {coupon && <div style={styles.summaryRow}><span style={styles.summaryLabel}>Discount ({COUPONS[coupon].label})</span><span style={styles.discountValue}>-₹{discount.toFixed(0)}</span></div>}
            <div style={styles.divider} />
            <div style={styles.totalRow}><span style={styles.totalLabel}>Total Amount</span><span style={styles.totalValue}>₹{total.toFixed(2)}</span></div>
            <button style={styles.checkoutBtn} onClick={onCheckout}>Proceed to Checkout →</button>
        </div>
    );
};

export default OrderSummary;