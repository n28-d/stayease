import { Link } from "react-router-dom";
import "./Home.css";
import bannerImg from "../assets/hero-ph.png";
import goa from "../assets/goa.webp";
import jaipur from "../assets/jaipur.avif";
import manali from "../assets/manali.avif";
import udaipur from "../assets/udaipur.jpg";

import {
    FaMapMarkerAlt, FaCalendarAlt, FaUser, FaSearch,
    FaShieldAlt, FaGift, FaHeadset, FaCheckCircle,
    FaStar, FaArrowRight
} from "react-icons/fa";

function Home() {
    return (
        <>
            <main className="home">

                {/* Hero */}
                <section className="hero">
                    <div className="container">
                        <img
                            className="hero-img"
                            src={bannerImg}
                            alt="Luxury tropical hotel swimming pool"
                        />

                        <div className="hero-overlay"></div>

                        <div className="hero-content">
                            <div className="hero-label">
                                <FaStar />
                                India's Trusted Hotel Booking Platform
                            </div>

                            <h1>
                                Find &amp; Book<br />
                                Your Perfect Stay
                            </h1>

                            <p>
                                Discover top-rated hotels, luxury stays, and
                                budget-friendly rooms across your favorite destinations.
                            </p>
                        </div>

                        {/* Search */}
                        <div className="booking-box">

                            <div className="booking-field">
                                <FaMapMarkerAlt />
                                <div>
                                    <h4>Destination</h4>
                                    <input type="text" placeholder="Where to go?" />
                                </div>
                            </div>

                            <div className="booking-field">
                                <FaCalendarAlt />
                                <div>
                                    <h4>Check-in</h4>
                                    <input type="date" />
                                </div>
                            </div>

                            <div className="booking-field">
                                <FaCalendarAlt />
                                <div>
                                    <h4>Check-out</h4>
                                    <input type="date" />
                                </div>
                            </div>

                            <div className="booking-field">
                                <FaUser />
                                <div>
                                    <h4>Guests</h4>
                                    <select defaultValue="2 Guests">
                                        <option>1 Guest</option>
                                        <option>2 Guests</option>
                                        <option>3 Guests</option>
                                        <option>4 Guests</option>
                                        <option>5+ Guests</option>
                                    </select>
                                </div>
                            </div>

                            <Link to="/Hotels" className="search-btn">
                                <FaSearch />
                            </Link>

                        </div>
                    </div>
                </section>

                {/* Benefits */}
                <section className="benefits">
                    <div className="container">

                        <div className="benefit">
                            <div className="benefit-icon">
                                <FaShieldAlt />
                            </div>
                            <div>
                                <h4>Best Price Guarantee</h4>
                                <p>Find the best deals</p>
                            </div>
                        </div>

                        <div className="benefit">
                            <div className="benefit-icon">
                                <FaGift />
                            </div>
                            <div>
                                <h4>Free Cancellation</h4>
                                <p>Flexible booking options</p>
                            </div>
                        </div>

                        <div className="benefit">
                            <div className="benefit-icon">
                                <FaHeadset />
                            </div>
                            <div>
                                <h4>24/7 Support</h4>
                                <p>We're here to help</p>
                            </div>
                        </div>

                        <div className="benefit">
                            <div className="benefit-icon">
                                <FaCheckCircle />
                            </div>
                            <div>
                                <h4>Verified Hotels</h4>
                                <p>Trusted stays</p>
                            </div>
                        </div>

                    </div>
                </section>

                {/* Popular Destinations */}
                <section className="destinations">
                    <div className="container">

                        <div className="section-head">
                            <div>
                                <h2>Popular Destinations</h2>
                                <p>Explore beautiful places for your next trip</p>
                            </div>

                            <Link to="/Hotels" className="view-all">
                                View All <FaArrowRight />
                            </Link>
                        </div>

                        <div className="destination-g">

                            <Link to="/Hotels" className="destination">
                                <img src={goa} alt="Goa beach" />
                                <div className="destination-name">Goa</div>
                            </Link>

                            <Link to="/Hotels" className="destination">
                                <img src={jaipur} alt="Jaipur palace" />
                                <div className="destination-name">Jaipur</div>
                            </Link>

                            <Link to="/Hotels" className="destination">
                                <img src={manali} alt="Manali mountains" />
                                <div className="destination-name">Manali</div>
                            </Link>

                            <Link to="/Hotels" className="destination">
                                <img src={udaipur} alt="Udaipur lake palace" />
                                <div className="destination-name">Udaipur</div>
                            </Link>

                        </div>
                    </div>
                </section>

            </main>
        </>
    );
}

export default Home;