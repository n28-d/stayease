
// import { Link } from "react-router-dom";
import "./Hotels.css";
import leela from "../assets/leela.avif";
import taj from "../assets/taj.avif";
import ocean from "../assets/ocean.jpg";
import {
    FaMapMarkerAlt, FaCalendarAlt, FaUser, FaHeart,
    FaSwimmingPool, FaWifi, FaUtensils, FaSpa,
    FaDumbbell, FaCar
} from "react-icons/fa";

function Hotels() {
    return (
        <>
            <div className="container">
                {/* Booking Summary */}
                <div className="booking-summary">

                    <div className="summary-item">
                        <FaMapMarkerAlt />
                        <span>Goa</span>
                    </div>

                    <div className="summary-item">
                        <FaCalendarAlt />
                        <span>Dec 17, 2026 - Dec 28, 2026</span>
                    </div>

                    <div className="summary-item">
                        <FaUser />
                        <span>2 Adults • 1 Room</span>
                    </div>

                    <button className="modify-btn">
                        Modify
                    </button>

                </div>

                {/* Main Content */}
                <div className="hotel-results">

                    {/* Filters */}
                    <aside className="hotel-filters">

                        <div className="filter-heading">
                            <h3>Filters</h3>
                            <button>Reset</button>
                        </div>

                        <div className="filter-group">
                            <h4>Price Range</h4>

                            <input
                                className="price-range"
                                type="range"
                                min="1000"
                                max="20000"
                            />

                            <p>₹1,000 - ₹20,000</p>
                        </div>

                        <div className="filter-group">
                            <h4>Star Rating</h4>

                            <label>
                                <input type="checkbox" />
                                <span className="stars">★★★★★</span>
                                (42)
                            </label>

                            <label>
                                <input type="checkbox" />
                                <span className="stars">★★★★☆</span>
                                (66)
                            </label>

                            <label>
                                <input type="checkbox" />
                                <span className="stars">★★★☆☆</span>
                                (24)
                            </label>

                            <label>
                                <input type="checkbox" />
                                <span className="stars">★★☆☆☆</span>
                                (8)
                            </label>
                        </div>

                        <div className="filter-group amenities">
                            <h4>Amenities</h4>

                            <label>
                                <input type="checkbox" defaultChecked />
                                <FaSwimmingPool />
                                Swimming Pool
                            </label>

                            <label>
                                <input type="checkbox" defaultChecked />
                                <FaWifi />
                                Free Wi-Fi
                            </label>

                            <label>
                                <input type="checkbox" defaultChecked />
                                <FaUtensils />
                                Restaurant
                            </label>

                            <label>
                                <input type="checkbox" />
                                <FaSpa />
                                Spa
                            </label>

                            <label>
                                <input type="checkbox" />
                                <FaDumbbell />
                                Gym
                            </label>

                            <label>
                                <input type="checkbox" />
                                <FaCar />
                                Parking
                            </label>
                        </div>

                    </aside>

                    {/* Hotel List */}
                    <section className="hotel-list">

                        <div className="results-heading">
                            <h3>142 Hotels Found</h3>

                            <select defaultValue="recommended">
                                <option value="recommended">
                                    Sort: Recommended
                                </option>

                                <option value="low">
                                    Price: Low to High
                                </option>

                                <option value="high">
                                    Price: High to Low
                                </option>

                                <option value="rating">
                                    Top Rated
                                </option>
                            </select>
                        </div>

                        {/* Hotel 1 */}
                        <div className="hotel-result-card">

                            <img
                                src={leela}
                                alt="The Leela Goa hotel"
                            />

                            <div className="result-details">

                                <div className="result-title">
                                    <h2>The Leela Goa</h2>
                                    <FaHeart className="heart-icon" />
                                </div>

                                <div className="rating-line">
                                    <span className="stars">★★★★☆</span>
                                    <b>4.8</b> (2.4k reviews)
                                </div>

                                <p>
                                    <FaMapMarkerAlt />
                                    Calangute, Goa
                                </p>

                                <div className="hotel-amenities">
                                    <span><FaSwimmingPool /> Pool</span>
                                    <span><FaWifi /> Wi-Fi</span>
                                    <span><FaUtensils /> Restaurant</span>
                                </div>

                                <div className="price-line">
                                    <strong>₹12,500</strong>
                                    /night
                                    <button>View Details</button>
                                </div>

                            </div>
                        </div>

                        {/* Hotel 2 */}
                        <div className="hotel-result-card">

                            <img
                                src={taj}
                                alt="Taj Holiday Resort"
                            />

                            <div className="result-details">

                                <div className="result-title">
                                    <h2>Taj Holiday Resort</h2>
                                    <FaHeart className="heart-icon" />
                                </div>

                                <div className="rating-line">
                                    <span className="stars">★★★★☆</span>
                                    <b>4.7</b> (1.8k reviews)
                                </div>

                                <p>
                                    <FaMapMarkerAlt />
                                    Baga, Goa
                                </p>

                                <div className="hotel-amenities">
                                    <span><FaSwimmingPool /> Pool</span>
                                    <span><FaSpa /> Spa</span>
                                    <span><FaWifi /> Wi-Fi</span>
                                </div>

                                <div className="price-line">
                                    <strong>₹9,800</strong>
                                    /night
                                    <button>View Details</button>
                                </div>

                            </div>
                        </div>

                        {/* Hotel 3 */}
                        <div className="hotel-result-card">

                            <img
                                src={ocean}
                                alt="Ocean Breeze Resort"
                            />

                            <div className="result-details">

                                <div className="result-title">
                                    <h2>Ocean Breeze Resort</h2>
                                    <FaHeart className="heart-icon" />
                                </div>

                                <div className="rating-line">
                                    <span className="stars">★★★★☆</span>
                                    <b>4.6</b> (1.1k reviews)
                                </div>

                                <p>
                                    <FaMapMarkerAlt />
                                    Candolim, Goa
                                </p>

                                <div className="hotel-amenities">
                                    <span><FaSwimmingPool /> Pool</span>
                                    <span><FaWifi /> Wi-Fi</span>
                                    <span><FaUtensils /> Restaurant</span>
                                </div>

                                <div className="price-line">
                                    <strong>₹8,200</strong>
                                    /night
                                    <button>View Details</button>
                                </div>

                            </div>
                        </div>

                    </section>
                </div>
            </div>

           
        </>
    );
}

export default Hotels;
