import React from 'react';
import './Footer.css';

const Footer = () => {
    return (
        <footer className="footer">
            <div className="footer-social-media">
                <div className="footer-social-media-text">Follow us on social media</div>
                <div className="footer-social-media-icons">
                <img src="/images/img12.png" alt="Instagram" className="social-media-icon" />
                    <img src="/images/img13.png "alt="Telegram" className="social-media-icon" />
                    <img src="/images/img14.png" alt="Facebook" className="social-media-icon" />
                    <img src="/images/img15.png" alt="YouTube" className="social-media-icon" />
                    <img src="/images/img16.png" alt="Twitter" className="social-media-icon" />
                </div>
            </div>
            <div className="footer-links-wrapper">
                <div className="footer-links-item">
                    <h3 className="footer-links-item-title">Useful Links</h3>
                    <ul className="footer-links">
                        <li className="footer-link">Home</li>
                        <li className="footer-link">Authors</li>
                        <li className="footer-link">Blog</li>
                        <li className="footer-link">About Us</li>
                        <li className="footer-link">Contact Us</li>
                    </ul>
                </div>
                <div className="footer-links-item">
                    <h3 className="footer-links-item-title">Contact Information</h3>
                    <div className="footer-address-wrapper">
                        <div className="footer-address-item">
                            <i className="bi bi-geo-alt-fill"></i>
                           54, Allah kovil street
                        </div>
                        <div className="footer-address-item">
                            <i className="bi bi-telephone-fill"></i>
                            123-456-789
                        </div>
                        <div className="footer-address-item">
                            <i className="bi bi-envelope-fill"></i>
                            123dd@email.com
                        </div>
                    </div>
                </div>
                <div className="footer-links-item">
                    <h3 className="footer-links-item-title">About Us</h3>
                    <p className="footer-description">
                        
                    </p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
