import { FaBed } from "react-icons/fa";
import "./Footer.css";
import { Link } from "react-router-dom";
import { FaRegCopyright } from "react-icons/fa";
import { FaPhone } from "react-icons/fa6";
import { MdEmail } from "react-icons/md";
import { FaLocationDot } from "react-icons/fa6";
import { FaFacebookF } from "react-icons/fa";
import { FaInstagram } from "react-icons/fa";
import { FaYoutube } from "react-icons/fa";
import { FaLinkedinIn } from "react-icons/fa6";

function Footer() {
    return (
        <>
            <footer>
                <div className="container">
                    <div className="footer">
                        <div className="logo">
                            <h1 style={{ display: "flex", alignItems: "center", gap: "4px" }}><FaBed className="icon" /><span style={{ color: "white" }}>StayEase</span></h1>
                        </div>

                        <div className="footin-1">
                            <div style={{ fontWeight: "bold" }}>Quick Links</div>
                            <ul>
                                <li><Link>Home</Link></li>
                                <li><Link>Hotels</Link></li>
                                <li><Link>offers</Link></li>
                            </ul>
                        </div>

                        <div className="footin-1">
                            <div style={{ fontweight: "bold" }}>Company</div>
                            <ul>
                                <li><Link>About Us</Link></li>
                                <li><Link>Contact Us</Link></li>
                                <li><Link>Terms & Conditions</Link></li>
                            </ul>
                            <div style={{ display: "flex", alignItems: "center" }}><FaRegCopyright />Stayease. All rights reserved.</div>
                        </div>

                        <div style={{ color: "white" }}>
                            <div style={{ fontweight: "bold" }}>Get in Touch</div>
                            <ul>
                                <li><Link style={{ display: "flex", alignItems: "center", textDecoration: "none", color: "white" }}><FaPhone /> +91-9512934779</Link></li>
                                <li><Link style={{ display: "flex", alignItems: "center", textDecoration: "none", color: "white" }}><MdEmail /> support@Stayease.com</Link></li>
                                <li><Link style={{ display: "flex", alignItems: "center", textDecoration: "none", color: "white" }}><FaLocationDot /> Surat, Gujarat, India</Link></li>
                            </ul>
                        </div>

                        <div style={{ color: "white" }}>
                            <div>Follow Us</div>
                            <div className="social-icon">
                                <Link><FaFacebookF /></Link>
                                <Link><FaInstagram /></Link>
                                <Link><FaYoutube /></Link>
                                <Link><FaLinkedinIn /></Link>
                            </div>
                        </div>
                    </div>
                </div>
            </footer>
        </>
    )
}
export default Footer;