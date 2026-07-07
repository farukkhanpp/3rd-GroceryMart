import React from "react";
import { getProductIcon } from "../utils/iconMapper";


const ProductCard = ({ product, cartQty, onAdd, onUpdateQty, styles, idx }) => {
    return (
        <div key={product.id} style={{ ...styles.card, animationDelay: `${idx * 0.03}s` }} className="product-card">
            {product.badge && <span style={styles.productBadge}>{product.badge}</span>}
            <div style={{ textAlign: "center" }}>{getProductIcon(product.icon, styles.productIcon)}</div>
            <div style={styles.productName}>{product.name}</div>
            <div style={styles.productCat}>{product.category}</div>
            <div style={styles.productPrice}>₹{product.price}</div>
            {cartQty ? (
                <div style={styles.qtyRow}>
                    <button style={styles.qtyBtn} onClick={() => onUpdateQty(product.id, -1)}>−</button>
                    <span style={styles.qtyNum}>{cartQty}</span>
                    <button style={styles.qtyBtn} onClick={() => onUpdateQty(product.id, 1)}>+</button>
                </div>
            ) : (
                <button style={styles.addBtn} className="add-btn" onClick={() => onAdd(product)}>+ Add to Cart</button>
            )}
        </div>
    );
};

export default ProductCard;