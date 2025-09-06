// Header.js
import React, { useState } from 'react'; 

import './Header.css';

const Header = () => {
    const [dropdownVisible, setDropdownVisible] = useState(false);

    const toggleDropdown = () => {
        setDropdownVisible(!dropdownVisible);
    };

    return (
        <header className="header">
            <h1>📚✨ Top Books for This Year 🌟📚 </h1>
            <div className="search-cart-container">
                <input type="text" placeholder="Search..." className="search-input" />
                <button className="search-button">🔍</button>
                <button className="cart-button">🛒</button>
            </div>
            <nav className="nav-menu">
                <ul>
                    <li><a href="#stores">📍 STORES & EVENTS</a></li>
                    <li><a href="#blog">📍 BLOG & PODCAST</a></li>
                    <li><a href="#membership">📍 MEMBERSHIP</a></li>
                    <li><a href="#coupons">📍 COUPONS & DEALS</a></li>
                    <li><a href="#bestsellers">📍 BESTSELLERS</a></li>
                    <li><a href="#giftcards">📍 GIFT CARDS</a></li>
                </ul>
                <div className="account-section">
                    <img src={process.env.PUBLIC_URL + '/images/img11.png'} alt="Account" className="account-icon" />
                    <a href="#account" className="account-link" onClick={toggleDropdown}>My Account ▼</a>
                    {dropdownVisible && (
                        <ul className="dropdown-menu vertical"> {/* Add 'vertical' class here */}
                            <li><a href="#signup">Sign Up</a></li>
                            <li><a href="#createaccount">Create Account</a></li>
                            <li><a href="#orderstatus">Order Status</a></li>
                            <li><a href="#manageaccount">Manage Account</a></li>
                            <li><a href="#paymentmethod">Payment Method</a></li>
                        </ul>
                    )}
                </div>
            </nav>
        </header>
    );
};   

export default Header;