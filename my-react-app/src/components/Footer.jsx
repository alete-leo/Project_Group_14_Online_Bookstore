import React from "react";
import "../assets/Footer.css";

function Footer() {
    const currentDate = new Date();
    const year = currentDate.getFullYear();

    return (
        <footer className="footer">
            <p>©{year} Bookstore. All rights reserved.</p>
        </footer>
    );
}

export default Footer;