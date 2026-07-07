import React from "react";
import ShoppingCartIcon from "@mui/icons-material/ShoppingCart";
import SearchIcon from "@mui/icons-material/Search";
import LightModeIcon from "@mui/icons-material/LightMode";
import DarkModeIcon from "@mui/icons-material/DarkMode";
import ShoppingBagIcon from "@mui/icons-material/ShoppingBag";
import { CATEGORIES } from "../data/categories";
import { SORTS } from "../data/sorts";


const Navbar = ({
    dark, setDark, view, setView, totalItems,
    search, setSearch, category, setCategory, sort, setSort,
    mobileMenuOpen, mobileMenuClosing, toggleMobileMenu, styles
}) => {
    return (
        <>

            <nav style={styles.nav}>
                <div style={styles.logoArea} onClick={() => setView("shop")}>
                    <ShoppingCartIcon style={styles.logoIcon} />
                    <div><span style={styles.logo}>GroceryMart</span><span style={styles.logoSub}>fresh</span></div>
                </div>
                {view === "shop" && (
                    <div className="desktop-filters" style={styles.desktopFilters}>
                        <div style={styles.searchBox}>
                            <SearchIcon style={styles.searchIcon} />
                            <input style={styles.searchInput} placeholder="Search fresh groceries..." value={search} onChange={(e) => setSearch(e.target.value)} />
                        </div>
                        <select style={styles.select} value={category} onChange={(e) => setCategory(e.target.value)}>
                            {CATEGORIES.map(c => <option key={c}>{c}</option>)}
                        </select>
                        <select style={styles.select} value={sort} onChange={(e) => setSort(e.target.value)}>
                            {SORTS.map(s => <option key={s}>{s}</option>)}
                        </select>
                    </div>
                )}
                <div className="nav-actions" style={styles.actions}>
                    <button style={styles.iconBtn} onClick={() => setDark(!dark)}>{dark ? <LightModeIcon style={{ fontSize: 20 }} /> : <DarkModeIcon style={{ fontSize: 20 }} />}</button>
                    <button style={styles.cartBtn} onClick={() => setView(view === "cart" ? "shop" : "cart")}>
                        {view === "cart" ? <ShoppingBagIcon style={{ fontSize: 18 }} /> : <ShoppingCartIcon style={{ fontSize: 18 }} />}
                        <span>{view === "cart" ? "Shop" : "Cart"}</span>
                        {totalItems > 0 && <span style={styles.badge}>{totalItems}</span>}
                    </button>
                    {view === "shop" && (
                        <button className="mobile-menu-btn" style={styles.mobileMenuBtn} onClick={toggleMobileMenu}>
                            {mobileMenuOpen ? "✕" : <SearchIcon style={{ fontSize: 20 }} />}
                        </button>
                    )}
                </div>
                {view === "shop" && (mobileMenuOpen || mobileMenuClosing) && (
                    <div style={styles.mobileDropdown(mobileMenuOpen, mobileMenuClosing)}>
                        <div style={styles.mobileSearchBox}>
                            <SearchIcon style={styles.searchIcon} />
                            <input style={styles.searchInput} placeholder="Search groceries..." value={search} onChange={(e) => setSearch(e.target.value)} />
                        </div>
                        <select style={styles.mobileSelect} value={category} onChange={(e) => { setCategory(e.target.value); toggleMobileMenu(); }}>
                            {CATEGORIES.map(c => <option key={c}>{c}</option>)}
                        </select>
                        <select style={styles.mobileSelect} value={sort} onChange={(e) => { setSort(e.target.value); toggleMobileMenu(); }}>
                            {SORTS.map(s => <option key={s}>{s}</option>)}
                        </select>
                    </div>
                )}
            </nav>
        </>

    );
};

export default Navbar;