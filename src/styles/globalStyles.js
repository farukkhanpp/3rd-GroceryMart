

export const getStyles = (dark, appVisible) => ({
  app: {
    width: "100%",
    minHeight: "100vh",
    margin: 0,
    padding: 0,
    // fontFamily: "'Inter', 'Poppins', 'Nunito', sans-serif",
    fontFamily: "'Quicksand', 'Roboto', sans-serif",
    background: dark
      ? "linear-gradient(135deg, #0a0f1a 0%, #0f1724 100%)"
      : "linear-gradient(125deg, #f0fdf4 0%, #e8f5e8 100%)",
    color: dark ? "#f1f7ee" : "#1a2e1a",
    transition: "all 0.3s ease, opacity 0.5s ease",
    display: "flex",
    flexDirection: "column",
    overflowX: "hidden",
    opacity: appVisible ? 1 : 0,
  },
  nav: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 16,
    padding: "12px 28px",
    background: dark ? "rgba(15, 23, 36, 0.95)" : "rgba(255, 255, 255, 0.95)",
    backdropFilter: "blur(20px)",
    boxShadow: dark
      ? "0 8px 32px rgba(0,0,0,0.3), inset 0 1px 0 rgba(255,255,255,0.05)"
      : "0 8px 32px rgba(0,0,0,0.08), inset 0 1px 0 rgba(255,255,255,0.9)",
    position: "sticky",
    top: 0,
    zIndex: 1100,
    flexWrap: "wrap",
    borderBottom: dark
      ? "1px solid rgba(80,100,80,0.3)"
      : "1px solid rgba(100,150,90,0.2)",
    borderRadius: 20,
 
        
           
        

  },
  logoArea: {
    display: "flex",
    alignItems: "center",
    gap: 10,
    cursor: "pointer",
    transition: "transform 0.2s",
  },
  logoIcon: {
    fontSize: 32,
    filter: "drop-shadow(0 2px 6px rgba(46,139,86,0.3))",
  },
  logo: {
    fontSize: 22,
    fontWeight: 800,
    background: "linear-gradient(135deg, #f5a623, #2e8b57, #49c77a)",
    WebkitBackgroundClip: "text",
    WebkitTextFillColor: "transparent",
    backgroundClip: "text",
    letterSpacing: -0.3,
  },
  logoSub: {
    fontSize: 10,
    fontWeight: 600,
    color: dark ? "#8ba888" : "#5a8f4a",
    marginLeft: 4,
  },
  desktopFilters: {
    display: "flex",
    alignItems: "center",
    gap: 12,
    flex: 1,
    maxWidth: "600px",
  },
  searchBox: {
    flex: 1,
    display: "flex",
    alignItems: "center",
    gap: 10,
    background: dark
      ? "rgba(30, 35, 45, 0.95)"
      : "rgba(245, 250, 240, 0.95)",
    padding: "10px 20px",
    border: dark
      ? "1px solid rgba(80,100,80,0.5)"
      : "1px solid rgba(80,120,70,0.2)",
    borderRadius: 20,
  },
  searchInput: {
    border: "none",
    background: "transparent",
    outline: "none",
    flex: 1,
    fontSize: 14,
    fontWeight: 500,
    color: dark ? "#f0f7ea" : "#1f3b1a",
  },
  searchIcon: {
    fontSize: 16,
    color: dark ? "#7a9a6e" : "#5a8f4a",
  },
  select: {
    background: dark
      ? "rgba(30, 35, 45, 0.95)"
      : "rgba(255, 255, 250, 0.95)",
    backdropFilter: "blur(4px)",
    border: dark ? "1px solid #3a4a3a" : "1px solid #cfdec9",
    padding: "10px 20px",
    fontSize: 13,
    fontWeight: 600,
    color: dark ? "#eef5e8" : "#2c4826",
    cursor: "pointer",
    outline: "none",
    borderRadius: 20,
  },
  actions: {
    display: "flex",
    alignItems: "center",
    gap: 10,
  },
  iconBtn: {
    background: dark ? "rgba(255,255,255,0.08)" : "rgba(0,0,0,0.04)",
    border: "none",
    cursor: "pointer",
    fontSize: 20,
    padding: "10px 14px",
    backdropFilter: "blur(4px)",
    display: "flex",
    alignItems: "center",
    gap: 6,
    fontWeight: 500,
    color: dark ? "#eef5e8" : "#2c4826",
    borderRadius: 20,
  },
  cartBtn: {
    display: "flex",
    alignItems: "center",
    gap: 8,
    background: "linear-gradient(135deg, #2e8b57, #3cb371)",
    color: "#fff",
    border: "none",
    padding: "10px 24px",
    fontSize: 14,
    fontWeight: 700,
    cursor: "pointer",
    boxShadow: "0 4px 12px rgba(46,139,86,0.3)",
    borderRadius: 20,
  },
  badge: {
    background: "#ff4757",
    color: "#fff",
    fontSize: 11,
    fontWeight: 800,
    padding: "2px 8px",
    marginLeft: 6,
    borderRadius: 20,
  },
  mobileMenuBtn: {
    background: dark ? "rgba(255,255,255,0.08)" : "rgba(0,0,0,0.04)",
    border: "none",
    cursor: "pointer",
    fontSize: 24,
    padding: "8px 12px",
    display: "none",
    borderRadius: 20,
  },
  mobileDropdown: (isVisible, isClosing) => ({
    position: "absolute",
    top: "100%",
    left: 0,
    right: 0,
    background: dark
      ? "rgba(15, 23, 36, 0.98)"
      : "rgba(255, 255, 245, 0.98)",
    backdropFilter: "blur(20px)",
    padding: "20px",
    display: "flex",
    flexDirection: "column",
    gap: 16,
    boxShadow: dark
      ? "0 20px 40px rgba(0,0,0,0.4)"
      : "0 20px 40px rgba(0,0,0,0.1)",
    zIndex: 999,
    borderRadius: "0 0 24px 24px",
    transition:
      "opacity 0.3s cubic-bezier(0.2, 0.9, 0.4, 1.1), transform 0.3s cubic-bezier(0.2, 0.9, 0.4, 1.1)",
    opacity: isVisible && !isClosing ? 1 : 0,
    transform: isVisible && !isClosing ? "translateY(0)" : "translateY(-20px)",
    pointerEvents: isVisible && !isClosing ? "auto" : "none",
    border: "none",
  }),
  mobileSearchBox: {
    display: "flex",
    alignItems: "center",
    gap: 10,
    background: dark
      ? "rgba(30, 35, 45, 0.95)"
      : "rgba(245, 250, 240, 0.95)",
    padding: "12px 20px",
    border: dark
      ? "1px solid rgba(80,100,80,0.5)"
      : "1px solid rgba(80,120,70,0.2)",
    borderRadius: 20,
  },
  mobileSelect: {
    background: dark
      ? "rgba(30, 35, 45, 0.95)"
      : "rgba(255, 255, 250, 0.95)",
    border: "none",
    padding: "12px 20px",
    fontSize: 14,
    fontWeight: 600,
    color: dark ? "#eef5e8" : "#2c4826",
    cursor: "pointer",
    outline: "none",
    width: "100%",
    borderRadius: 20,
    boxShadow: dark
      ? "0 1px 3px rgba(0,0,0,0.2)"
      : "0 1px 3px rgba(0,0,0,0.05)",
  },
  hero: {
    margin: "24px 28px",
    background: dark
      ? "linear-gradient(115deg, #1e422b, #2c6241, #236b42)"
      : "linear-gradient(135deg, #c6f0d1, #90d6a8, #58b97c)",
    padding: "48px 56px",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    overflow: "hidden",
    boxShadow: "0 20px 40px -12px rgba(0,0,0,0.25)",
    animation: "fadeSlideUp 0.6s ease",
    borderRadius: 20,
  },
  heroText: {
    maxWidth: 500,
    zIndex: 2,
  },
  heroTitle: {
    fontSize: 42,
    fontWeight: 900,
    color: "#fff",
    marginBottom: 16,
    lineHeight: 1.2,
    textShadow: "0 2px 10px rgba(0,0,0,0.1)",
  },
  heroSub: {
    fontSize: 16,
    color: "rgba(255,255,245,0.95)",
    marginBottom: 28,
    fontWeight: 500,
  },
  shopNowBtn: {
    background: "rgba(255,255,255,0.95)",
    color: "#236b42",
    border: "none",
    padding: "12px 32px",
    fontSize: 15,
    fontWeight: 800,
    cursor: "pointer",
    borderRadius: 20,
  },
  heroIconGroup: {
    display: "flex",
    gap: 16,
    fontSize: 64,
    filter: "drop-shadow(0 10px 20px rgba(0,0,0,0.2))",
    animation: "float 3s ease-in-out infinite",
  },
  stats: {
    padding: "0 28px 16px",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
  },
  statsText: {
    fontSize: 13,
    fontWeight: 600,
    background: dark ? "rgba(0,0,0,0.3)" : "rgba(255,255,255,0.6)",
    backdropFilter: "blur(8px)",
    padding: "6px 16px",
    borderRadius: 20,
  },
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))",
    gap: 24,
    padding: "0 28px 48px",
  },
  card: {
    background: dark
      ? "rgba(22, 27, 34, 0.8)"
      : "rgba(255, 255, 255, 0.85)",
    backdropFilter: "blur(12px)",
    padding: "24px 20px",
    border: dark
      ? "1px solid rgba(80,100,75,0.4)"
      : "1px solid rgba(100,130,90,0.25)",
    boxShadow: dark
      ? "0 8px 20px rgba(0,0,0,0.3)"
      : "0 8px 20px rgba(0,0,0,0.08)",
    transition: "all 0.3s cubic-bezier(0.2, 0.9, 0.4, 1.1)",
    position: "relative",
    animation: "bounceIn 0.4s ease backwards",
    borderRadius: 20,
  },
  productIcon: {
    fontSize: 64,
    textAlign: "center",
    display: "block",
    marginBottom: 12,
    filter: "drop-shadow(0 4px 8px rgba(0,0,0,0.1))",
    width: "100%",
  },
  productName: {
    fontSize: 16,
    fontWeight: 800,
    marginBottom: 6,
    letterSpacing: -0.3,
  },
  productCat: {
    fontSize: 11,
    color: "#96a788",
    marginBottom: 8,
    fontWeight: 600,
    textTransform: "uppercase",
  },
  productPrice: {
    fontSize: 22,
    fontWeight: 800,
    color: "#3aa86a",
  },
  addBtn: {
    width: "100%",
    marginTop: 16,
    background: "linear-gradient(95deg, #328f58, #49bc78)",
    color: "#fff",
    border: "none",
    padding: "12px 0",
    fontSize: 14,
    fontWeight: 800,
    cursor: "pointer",
    borderRadius: 20,
  },
  qtyRow: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    marginTop: 16,
    background: dark ? "rgba(0,0,0,0.3)" : "rgba(210,230,200,0.6)",
    padding: "6px 8px",
    borderRadius: 20,
  },
  qtyBtn: {
    width: 36,
    height: 36,
    border: "none",
    background: dark ? "#3c5843" : "#eef5ea",
    color: "#2b7346",
    fontWeight: 900,
    fontSize: 20,
    cursor: "pointer",
    borderRadius: 20,
  },
  qtyNum: {
    fontWeight: 800,
    fontSize: 18,
    color: dark ? "#eef3e8" : "#234d1f",
  },
  productBadge: {
    position: "absolute",
    top: 16,
    right: 16,
    background: "linear-gradient(125deg, #f5a623, #e67e22)",
    color: "#fff",
    fontSize: 10,
    fontWeight: 800,
    padding: "5px 12px",
    animation: "floatBadge 2s ease-in-out infinite",
    borderRadius: 20,
  },
  cartPage: {
    display: "flex",
    gap: 32,
    padding: "28px",
    flexWrap: "wrap",
    flex: 1,
  },
  cartMain: {
    flex: 1,
    background: dark
      ? "rgba(22, 27, 34, 0.8)"
      : "rgba(255, 255, 245, 0.8)",
    backdropFilter: "blur(12px)",
    border: dark
      ? "1px solid rgba(70,90,70,0.4)"
      : "1px solid rgba(100,130,90,0.3)",
    padding: 32,
    borderRadius: 20,
  },
  cartTitle: {
    fontSize: 24,
    fontWeight: 800,
    marginBottom: 24,
    display: "flex",
    alignItems: "center",
    gap: 12,
  },
  cartItem: {
    display: "flex",
    alignItems: "center",
    gap: 20,
    padding: "20px 0",
    borderBottom: dark
      ? "1px solid rgba(80,100,75,0.4)"
      : "1px solid rgba(130,160,110,0.3)",
    flexWrap: "wrap",
  },
  cartItemIcon: {
    fontSize: 48,
  },
  cartItemInfo: {
    flex: 1,
    minWidth: "140px",
  },
  cartItemName: {
    fontWeight: 800,
    fontSize: 16,
    marginBottom: 4,
  },
  cartItemPrice: {
    color: "#3ca06c",
    fontWeight: 700,
    fontSize: 13,
  },
  cartItemTotal: {
    fontWeight: 800,
    fontSize: 20,
    color: dark ? "#eef3e5" : "#1e511e",
  },
  emptyCart: {
    textAlign: "center",
    padding: "60px 0",
  },
  emptyIcon: {
    fontSize: 80,
    opacity: 0.7,
    marginBottom: 20,
  },
  orderSummary: {
    width: 360,
    background: dark
      ? "rgba(18, 22, 28, 0.85)"
      : "rgba(255, 255, 248, 0.85)",
    backdropFilter: "blur(12px)",
    border: dark
      ? "1px solid rgba(70,90,65,0.5)"
      : "1px solid rgba(100,130,85,0.3)",
    padding: 28,
    position: "sticky",
    top: 100,
    borderRadius: 20,
  },
  summaryTitle: {
    fontSize: 22,
    fontWeight: 800,
    marginBottom: 24,
  },
  couponSection: {
    marginBottom: 28,
  },
  couponLabel: {
    fontSize: 13,
    fontWeight: 700,
    color: "#86a77a",
    marginBottom: 12,
  },
  couponBtns: {
    display: "flex",
    flexWrap: "wrap",
    gap: 10,
  },
  couponBtn: (active) => ({
    padding: "8px 16px",
    fontSize: 12,
    fontWeight: 700,
    cursor: "pointer",
    border: active
      ? "2px solid #3f9e63"
      : dark
      ? "1px solid #4b6e47"
      : "1px solid #bcddaf",
    background: active
      ? dark
        ? "#2d553b"
        : "#e0f3dc"
      : dark
      ? "#262e2a"
      : "#fafef7",
    color: active ? "#f5a623" : dark ? "#cddfc5" : "#416d34",
    borderRadius: 20,
  }),
  divider: {
    borderTop: dark ? "1px solid #3c5340" : "1px solid #cfe2c6",
    margin: "20px 0",
  },
  summaryRow: {
    display: "flex",
    justifyContent: "space-between",
    marginBottom: 14,
  },
  summaryLabel: {
    fontSize: 14,
    color: "#8aa881",
  },
  summaryValue: {
    fontSize: 15,
    fontWeight: 700,
  },
  discountValue: {
    color: "#fa7c5e",
    fontWeight: 800,
  },
  totalRow: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 28,
  },
  totalLabel: {
    fontSize: 18,
    fontWeight: 800,
  },
  totalValue: {
    fontSize: 32,
    fontWeight: 900,
    color: "#46b374",
  },
  checkoutBtn: {
    width: "100%",
    padding: "16px 0",
    background: "linear-gradient(105deg, #348f58, #5ac489)",
    color: "#fff",
    border: "none",
    fontSize: 16,
    fontWeight: 800,
    cursor: "pointer",
    borderRadius: 20,
  },
  toast: {
    position: "fixed",
    bottom: 32,
    left: "50%",
    transform: "translateX(-50%)",
    background: dark ? "#1f3d2e" : "#ffffff",
    backdropFilter: "blur(12px)",
    color: dark ? "#f4fce8" : "#2f6e47",
    padding: "12px 28px",
    fontSize: 14,
    fontWeight: 700,
    boxShadow: "0 12px 28px rgba(0,0,0,0.2)",
    zIndex: 9998,
    whiteSpace: "nowrap",
    animation: "slideUp 0.3s ease",
    border: "1px solid rgba(70,150,90,0.5)",
    borderRadius: 20,
  },
  footer: {
    marginTop: "auto",
    background: dark
      ? "rgba(10, 15, 26, 0.95)"
      : "rgba(255, 255, 250, 0.9)",
    backdropFilter: "blur(20px)",
    borderTop: dark
      ? "1px solid rgba(80,100,80,0.3)"
      : "1px solid rgba(100,150,90,0.2)",
    padding: "48px 28px 24px",
    borderRadius: 20,
  },
  footerContent: {
    maxWidth: "1400px",
    margin: "0 auto",
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
    gap: 40,
    marginBottom: 40,
  },
  footerSection: {
    display: "flex",
    flexDirection: "column",
    gap: 16,
  },
  footerLogo: {
    display: "flex",
    alignItems: "center",
    gap: 10,
    marginBottom: 8,
  },
  footerLogoIcon: {
    fontSize: 36,
  },
  footerLogoText: {
    fontSize: 24,
    fontWeight: 800,
    background:
      "linear-gradient(135deg, #f5a623, #2e8b57, #49c77a)",
    WebkitBackgroundClip: "text",
    WebkitTextFillColor: "transparent",
    backgroundClip: "text",
  },
  footerDesc: {
    fontSize: 14,
    color: dark ? "#9aa89e" : "#5a7052",
    lineHeight: 1.6,
  },
  footerTitle: {
    fontSize: 18,
    fontWeight: 700,
    marginBottom: 8,
    color: dark ? "#eef5e8" : "#2c4826",
  },
  footerLinks: {
    display: "flex",
    flexDirection: "column",
    gap: 12,
  },
  footerLink: {
    color: dark ? "#9aa89e" : "#5a7052",
    textDecoration: "none",
    fontSize: 14,
    transition: "color 0.2s",
    cursor: "pointer",
    background: "none",
    border: "none",
    textAlign: "left",
    padding: 0,
    borderRadius: 20,
  },
  socialLinks: {
    display: "flex",
    gap: 16,
    marginTop: 8,
  },
  socialIcon: {
    width: 40,
    height: 40,
    background: dark
      ? "rgba(255,255,255,0.08)"
      : "rgba(0,0,0,0.05)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    cursor: "pointer",
    borderRadius: 20,
  },
  newsletterWrapper: {
    background: dark
      ? "rgba(46, 139, 86, 0.15)"
      : "rgba(46, 139, 86, 0.08)",
    padding: "20px",
    marginTop: 8,
    borderRadius: 20,
  },
  newsletterBox: {
    display: "flex",
    gap: 12,
    marginTop: 12,
    flexWrap: "wrap",
  },
  newsletterInputWrapper: {
    flex: 1,
    position: "relative",
    display: "flex",
    alignItems: "center",
  },
  inputIcon: {
    position: "absolute",
    left: 16,
    fontSize: 18,
    color: "#3cb371",
    zIndex: 1,
  },
  newsletterInput: {
    width: "100%",
    padding: "14px 16px 14px 48px",
    border: dark ? "1px solid #3a4a3a" : "1px solid #cfdec9",
    background: dark ? "rgba(30, 35, 45, 0.9)" : "#ffffff",
    color: dark ? "#f0f7ea" : "#1f3b1a",
    outline: "none",
    fontSize: 14,
    fontWeight: 500,
    borderRadius: 30,
    boxShadow: "0 1px 3px rgba(0,0,0,0.05)",
  },
  newsletterBtn: {
    padding: "14px 28px",
    background: "linear-gradient(135deg, #2e8b57, #85b33c)",
    color: "#fff",
    border: "none",
    fontWeight: 700,
    fontSize: 14,
    cursor: "pointer",
    display: "flex",
    alignItems: "center",
    gap: 8,
    whiteSpace: "nowrap",
    borderRadius: 30,
  },
  newsletterPerks: {
    display: "flex",
    gap: 16,
    marginTop: 16,
    flexWrap: "wrap",
  },
  perkItem: {
    display: "flex",
    alignItems: "center",
    gap: 6,
    fontSize: 12,
    color: dark ? "#9aa89e" : "#6a8a60",
  },
  footerBottom: {
    borderTop: dark
      ? "1px solid rgba(80,100,80,0.3)"
      : "1px solid rgba(100,150,90,0.2)",
    paddingTop: 24,
    textAlign: "center",
    fontSize: 13,
    color: dark ? "#8ba888" : "#6a8a60",
    maxWidth: "1400px",
    margin: "0 auto",
  },
  paymentIcons: {
    display: "flex",
    justifyContent: "center",
    gap: 12,
    marginTop: 16,
    fontSize: 24,
  },
});