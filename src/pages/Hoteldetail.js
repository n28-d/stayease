
import "./Hoteldetail.css";
import { Link } from "react-router-dom";
import leela from "../assets/leela.avif";

import {
    FaCalendarAlt,
    FaUser,
    FaCheck,
    FaStar,
    FaMapMarkerAlt,
    FaSwimmingPool,
    FaSpa,
    FaUtensils,
    FaDumbbell,
    FaWifi
} from "react-icons/fa";

function Hoteldetail() {
    return (
        <>
            <main className="hotel-page">

                <section className="hotel-section">
                    <div className="container">

                        {/* Hotel Images and Booking Details */}
                        <div className="hotel-top">

                            {/* Hotel Images */}
                            <div className="hotel-images">

                                <img
                                    src={leela}
                                    alt="The Leela Goa"
                                    className="hotel-main-img"
                                />

                                <div className="hotel-small-images">
                                    <img src={leela} alt="Hotel view" />
                                    <img src={leela} alt="Hotel room" />
                                    <img src={leela} alt="Swimming pool" />

                                    <div className="more-images">
                                        +12
                                    </div>
                                </div>

                            </div>

                            {/* Booking Details */}
                            <div className="booking-details">

                                <h2>₹12,500 <span>/night</span></h2>

                                <div className="booking-info">

                                    <div className="booking-field">
                                        <p><FaCalendarAlt /> Check-in</p>
                                        <h4>Dec 17, 2026</h4>
                                    </div>

                                    <div className="booking-field">
                                        <p><FaCalendarAlt /> Check-out</p>
                                        <h4>Dec 20, 2026</h4>
                                    </div>

                                    <div className="booking-field">
                                        <p><FaUser /> Guests</p>
                                        <h4>2 Adults, 1 Room</h4>
                                    </div>

                                </div>

                                <Link to="/Booking" className="book-btn">
                                    Book Now
                                </Link>

                                <div className="booking-features">
                                    <p><FaCheck /> Free cancellation</p>
                                    <p><FaCheck /> Pay at hotel available</p>
                                    <p><FaCheck /> Instant confirmation</p>
                                </div>

                            </div>

                        </div>

                        {/* Hotel Information */}
                        <div className="hotel-info">

                            <h1>The Leela Goa</h1>

                            <p className="hotel-rating">
                                <FaStar /> 4.8
                                <span>(2,421 reviews)</span>
                            </p>

                            <p className="hotel-location">
                                <FaMapMarkerAlt />
                                Calangute, Goa, India
                            </p>

                            {/* Hotel Facilities */}
                            <div className="hotel-facilities">

                                <span><FaSwimmingPool /> Pool</span>
                                <span><FaSpa /> Spa</span>
                                <span><FaUtensils /> Restaurant</span>
                                <span><FaDumbbell /> Gym</span>
                                <span><FaWifi /> Wi-Fi</span>

                            </div>

                        </div>

                        {/* Hotel Navigation */}
                        <div className="hotel-tabs">

                            <a href="#overview" className="active">
                                Overview
                            </a>

                            <a href="#rooms">Rooms</a>

                            <a href="#reviews">Reviews</a>

                            <a href="#policies">Policies</a>

                            <a href="#location">Location</a>

                        </div>

                        {/* About Hotel */}
                        <div className="about-hotel" id="overview">

                            <h3>About This Hotel</h3>

                            <p>
                                A luxurious beachfront resort in Goa offering
                                world-class amenities, elegant rooms, and a
                                memorable stay experience.
                            </p>

                        </div>

                    </div>
                </section>

            </main>
        </>
    );
}

export default Hoteldetail;
