import React from "react";
import SpaIcon from "@mui/icons-material/Spa";
import AppleIcon from "@mui/icons-material/Apple";
import GrassIcon from "@mui/icons-material/Grass";
import LocalDrinkIcon from "@mui/icons-material/LocalDrink";


const Hero = ({ styles }) => {
    return (
        <div style={styles.hero}>
            <div style={styles.heroText}>
                <div style={styles.heroTitle}>Fresh from Nature 🌱</div>
                <div style={styles.heroSub}>Organic vegetables, farm eggs, dairy & more — delivered to your doorstep</div>
                <button style={styles.shopNowBtn} onClick={() => document.getElementById("products")?.scrollIntoView({ behavior: "smooth" })}>Explore Collection →</button>
            </div>
            <div className="hero-icon-group">
                <SpaIcon style={{ fontSize: "inherit" }} />
                <AppleIcon style={{ fontSize: "inherit" }} />
                <GrassIcon style={{ fontSize: "inherit" }} />
                <LocalDrinkIcon style={{ fontSize: "inherit" }} />
            </div>
        </div>
    );
};

export default Hero;