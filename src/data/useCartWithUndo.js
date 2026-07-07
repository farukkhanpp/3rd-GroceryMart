import { useState, useCallback, useRef } from "react";

export function useCartWithUndo(initialCart = {}) {
    const [cart, setCart] = useState(initialCart);
    const historyRef = useRef({}); 

    const onUpdateQty = useCallback((productId, delta) => {
        setCart(prev => {
            const currentQty = prev[productId] || 0;
            historyRef.current[productId] = currentQty; 
            const newQty = Math.max(0, currentQty + delta);
            return { ...prev, [productId]: newQty };
        });
    }, []);

    const onUndoQty = useCallback((productId) => {
        setCart(prev => {
            const prevQty = historyRef.current[productId];
            if (prevQty === undefined) return prev;
            const updated = { ...prev, [productId]: prevQty };
            delete historyRef.current[productId];
            return updated;
        });
    }, []);

    const hasUndo = useCallback((productId) => {
        return historyRef.current[productId] !== undefined;
    }, []);

    return { cart, setCart, onUpdateQty, onUndoQty, hasUndo };
}