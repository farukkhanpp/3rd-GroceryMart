import React from "react";
import { getProductIcon } from "../utils/iconMapper";
import UndoIcon from "@mui/icons-material/Undo";

const CartItem = ({ product, quantity, onUpdateQty, onUndoQty, canUndo, styles }) => {
    return (
        <div className="cart-item" style={styles.cartItem}>
            <div className="cart-item-icon" style={styles.cartItemIcon}>
                {getProductIcon(product.icon, { fontSize: 48 })}
            </div>
            <div style={styles.cartItemInfo}>
                <div style={styles.cartItemName}>{product.name}</div>
                <div style={styles.cartItemPrice}>₹{product.price} each</div>
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                <button style={styles.qtyBtn} onClick={() => onUpdateQty(product.id, -1)}>−</button>
                <span style={{ fontWeight: 800, fontSize: 18, minWidth: 30, textAlign: "center" }}>{quantity}</span>
                <button style={styles.qtyBtn} onClick={() => onUpdateQty(product.id, 1)}>+</button>
                {canUndo && (
                    <UndoIcon
                        style={{ cursor: "pointer", marginLeft: 8, color: "#86a77a", fontSize: 20 }}
                        onClick={() => onUndoQty(product.id)}
                        titleAccess="Undo"
                    />
                )}
            </div>
            <div className="cart-item-total" style={styles.cartItemTotal}>₹{product.price * quantity}</div>
        </div>
    );
};

export default CartItem;