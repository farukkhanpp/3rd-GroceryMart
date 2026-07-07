import React from "react";
import ShoppingCartIcon from "@mui/icons-material/ShoppingCart";
import ShoppingBagIcon from "@mui/icons-material/ShoppingBag";
import CartItem from "./CartItem";
import OrderSummary from "./OrderSummary";

const CartView = ({ cartProducts, cart, onUpdateQty, onUndoQty, hasUndo, subtotal, discount, total, coupon, setCoupon, onCheckout, setView, styles }) => {
    if (cartProducts.length === 0) {
        return (
            <div style={styles.cartPage} className="cart-responsive">
                <div style={styles.cartMain}>
                    <div style={styles.emptyCart}>
                        <ShoppingBagIcon style={styles.emptyIcon} />
                        <div style={{ fontWeight: 600, marginBottom: 20 }}>Your cart is empty</div>
                        <button style={{ ...styles.shopNowBtn, background: "transparent", border: "2px solid #3ca06c", color: "#3ca06c" }} onClick={() => setView("shop")}>Start Shopping</button>
                    </div>
                </div>
            </div>
        );
    }
    return (
        <div style={styles.cartPage} className="cart-responsive">
            <div style={styles.cartMain}>
                <div style={styles.cartTitle}><ShoppingCartIcon /> Your Cart <span style={{ fontSize: 14, color: "#86a77a" }}>({cartProducts.length} items)</span></div>
                {cartProducts.map(product => (
                    <CartItem
                        key={product.id}
                        product={product}
                        quantity={cart[product.id]}
                        onUpdateQty={onUpdateQty}
                        onUndoQty={onUndoQty}
                        canUndo={hasUndo ? hasUndo(product.id) : false}
                        styles={styles}
                    />
                ))}
            </div>
            <OrderSummary subtotal={subtotal} discount={discount} total={total} coupon={coupon} setCoupon={setCoupon} onCheckout={onCheckout} styles={styles} />
        </div>
    );
};

export default CartView;