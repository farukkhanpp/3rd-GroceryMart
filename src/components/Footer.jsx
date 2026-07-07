import React from "react";
import LocalGroceryStoreIcon from "@mui/icons-material/LocalGroceryStore";
import EmailIcon from "@mui/icons-material/Email";
import StarIcon from "@mui/icons-material/Star";
import CelebrationIcon from "@mui/icons-material/Celebration";
import LocalShippingIcon from "@mui/icons-material/LocalShipping";
import ShoppingBagIcon from "@mui/icons-material/ShoppingBag";
import ShoppingCartIcon from "@mui/icons-material/ShoppingCart";
import InventoryIcon from "@mui/icons-material/Inventory";
import HelpIcon from "@mui/icons-material/Help";
import PhoneIcon from "@mui/icons-material/Phone";
import AutorenewIcon from "@mui/icons-material/Autorenew";
import LockIcon from "@mui/icons-material/Lock";
import CreditCardIcon from "@mui/icons-material/CreditCard";
import FacebookIcon from "@mui/icons-material/Facebook";
import InstagramIcon from "@mui/icons-material/Instagram";
import TwitterIcon from "@mui/icons-material/Twitter";
import ChatIcon from "@mui/icons-material/Chat";




const Footer = ({ styles, email, setEmail, handleSubscribe, setView }) => {
    return (
        <footer style={styles.footer}>
            <div style={styles.footerContent}>
                <div style={styles.footerSection}>
                    <div style={styles.footerLogo}><LocalGroceryStoreIcon style={styles.footerLogoIcon} /><span style={styles.footerLogoText}>GroceryMart</span></div>
                    <p style={styles.footerDesc}>Your one-stop destination for fresh, organic, and high-quality groceries delivered straight to your doorstep with love and care.</p>
                    <div style={styles.socialLinks}>
                        <div className="social-icon" style={styles.socialIcon}><FacebookIcon /></div>
                        <div className="social-icon" style={styles.socialIcon}><InstagramIcon /></div>
                        <div className="social-icon" style={styles.socialIcon}><TwitterIcon /></div>
                        <div className="social-icon" style={styles.socialIcon}><ChatIcon /></div>
                    </div>
                </div>
                <div style={styles.footerSection}>
                    <h4 style={styles.footerTitle}>Quick Links</h4>
                    <div style={styles.footerLinks}>
                        <button className="footer-link" style={styles.footerLink} onClick={() => setView("shop")}><ShoppingBagIcon style={{ fontSize: 14, marginRight: 8 }} /> Shop Now</button>
                        <button className="footer-link" style={styles.footerLink} onClick={() => setView("cart")}><ShoppingCartIcon style={{ fontSize: 14, marginRight: 8 }} /> My Cart</button>
                        <a href="#" style={styles.footerLink}><InventoryIcon style={{ fontSize: 14, marginRight: 8 }} /> Track Order</a>
                        <a href="#" style={styles.footerLink}><StarIcon style={{ fontSize: 14, marginRight: 8 }} /> Offers & Deals</a>
                    </div>
                </div>
                <div style={styles.footerSection}>
                    <h4 style={styles.footerTitle}>Support</h4>
                    <div style={styles.footerLinks}>
                        <a href="#" style={styles.footerLink}><HelpIcon style={{ fontSize: 14, marginRight: 8 }} /> Help Center</a>
                        <a href="#" style={styles.footerLink}><PhoneIcon style={{ fontSize: 14, marginRight: 8 }} /> Contact Us</a>
                        <a href="#" style={styles.footerLink}><AutorenewIcon style={{ fontSize: 14, marginRight: 8 }} /> Returns Policy</a>
                        <a href="#" style={styles.footerLink}><LockIcon style={{ fontSize: 14, marginRight: 8 }} /> Privacy Policy</a>
                    </div>
                </div>
                <div style={styles.footerSection}>
                    <h4 style={styles.footerTitle}>📧 Stay Updated</h4>
                    <p style={styles.footerDesc}>Get fresh offers & exclusive deals directly in your inbox!</p>
                    <div style={styles.newsletterWrapper}>
                        <div className="newsletter-box" style={styles.newsletterBox}>
                            <div className="newsletter-input-wrapper" style={styles.newsletterInputWrapper}>
                                <EmailIcon style={styles.inputIcon} />
                                <input type="email" placeholder="Enter your email address" value={email} onChange={(e) => setEmail(e.target.value)} onKeyPress={(e) => e.key === "Enter" && handleSubscribe()} style={styles.newsletterInput} className="newsletter-input" />
                            </div>
                            <button className="newsletter-btn" style={styles.newsletterBtn} onClick={handleSubscribe}><span>✉️</span> Subscribe</button>
                        </div>
                        <div className="newsletter-perks" style={styles.newsletterPerks}>
                            <div style={styles.perkItem}><StarIcon style={{ fontSize: 12 }} /> 10% off first order</div>
                            <div style={styles.perkItem}><CelebrationIcon style={{ fontSize: 12 }} /> Exclusive deals</div>
                            <div style={styles.perkItem}><LocalShippingIcon style={{ fontSize: 12 }} /> Free delivery updates</div>
                        </div>
                    </div>
                </div>
            </div>
            <div style={styles.footerBottom}>
                <div>© 07-07-2026 GroceryMart • Fresh Grocery Delivery. All rights reserved.</div>
                <div>Created By • Faruk Khan 💗.</div>
                <div style={styles.paymentIcons}><CreditCardIcon /> <LockIcon /> <LocalShippingIcon /> <CelebrationIcon /></div>
            </div>
        </footer>
    );
};

export default Footer;