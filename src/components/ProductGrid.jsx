import React from "react";
import ProductCard from "./ProductCard";
import SearchIcon from "@mui/icons-material/Search";



const ProductGrid = ({ products, cart, onAdd, onUpdateQty, styles }) => {
    if(products.length === 0){
        return (
            <div style={{ gridColumn: "1/-1", textAlign: "center", padding: "80px 0" }}>
                <SearchIcon style={{ fontSize: 64, opacity: 0.5 }} />
                <div style={{ fontWeight: 700, marginTop: 16 }}>No products found</div>
                <div style={{ fontSize: 14, marginTop: 8 }}>Try adjusting your search</div>
            </div>
        );
    }
    return (
        <div style={styles.grid} className="product-grid" id="products">
            {products.map((product, idx) => (
                <ProductCard
                    key={product.id}
                    product={product}
                    cartQty={cart[product.id]}
                    onAdd={onAdd}
                    onUpdateQty={onUpdateQty}
                    styles={styles}
                    idx={idx}
                />
            ))}
        </div>
    );
};

export default ProductGrid;