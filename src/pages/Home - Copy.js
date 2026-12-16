import { Link } from "react-router-dom";
import "./Home.css";
import heroImg from '../assets/hero-ph.png';
import hotel1 from '../assets/dhot.jpg';
import hotel2 from '../assets/mhot.webp';
import hotel3 from '../assets/ahot.jpg';
import hotel4 from '../assets/mahot.jpg';
import kathmandu from '../assets/kathmandu.jpg';
import pokhara from '../assets/pokhara.jpg';
import nagarkot from '../assets/nagarkot.jpg';
import chitwan from '../assets/chitwan.jpg';
import offerimg from '../assets/offerimg.png';
import { FaArrowRight } from "react-icons/fa";
import { BsTag } from "react-icons/bs";
import { FaLocationDot } from "react-icons/fa6";
import { SlCalender } from "react-icons/sl";
import { MdOutlinePeople } from "react-icons/md";
import { FaAngleDown } from "react-icons/fa";
import { CiSearch } from "react-icons/ci";
import { IoShieldCheckmarkOutline } from "react-icons/io5";
import { CiStar } from "react-icons/ci";
import { TfiHeadphoneAlt } from "react-icons/tfi";
import { FaRegCalendarCheck } from "react-icons/fa";
import { CiLocationOn } from "react-icons/ci";
import { CiHeart } from "react-icons/ci";
import { FaStar } from "react-icons/fa";
import { LuBedDouble } from "react-icons/lu";



function Home() {
    return (
        <>
            <main>
                <div className="container">
                    <div className="hero">
                        <img className="img1" src={heroImg} alt="Hero banner" />

                        <div className="hero-text">
                            <span style={{ color: " rgb(253, 199, 125)" }}>discover . book . stay</span>
                            <h1>Find Your Perfect Stay</h1>
                            <span>Book hotels,explore amazing destinations,and enjoy<br />exclusive deals for a comfortable and memorable journey.</span><br /><br />
                            <div className="hero-btn">
                                <Link to="/Hotels" className="hero-btn1" style={{ display: "flex", alignItems: "center", gap: "10px" }}>Explore Hotels<FaArrowRight className="ib" /></Link>
                                <Link className="hero-btn2" style={{ display: "flex", alignItems: "center", gap: "10px" }}><BsTag className="ic" />View Offers</Link>
                            </div>
                        </div>
                        <div className="searchhot-box">
                            <div className="searchhot-in">
                                <div className="f2">
                                    <FaLocationDot />
                                </div>
                                <div className="searchhot-in1">
                                    <div>Destination</div>
                                    <input id="inptbox" type="text" placeholder="Where are you going?"></input>
                                </div>
                            </div>
                            <div className="searchhot-in">
                                <div className="f2">
                                    <SlCalender />
                                </div>
                                <div className="searchhot-in1">
                                    <Link style={{ color: "black" }}>Check-in</Link>
                                    <Link style={{ color: "gray" }}>Select date</Link>
                                </div>
                            </div>
                            <div className="searchhot-in">
                                <div className="f2">
                                    <SlCalender />
                                </div>
                                <div className="searchhot-in1">
                                    <Link style={{ color: "black" }}>Check-out</Link>
                                    <Link style={{ color: "gray" }}>Select date</Link>
                                </div>
                            </div>
                            <div className="searchhot-in">
                                <div className="f2">
                                    <MdOutlinePeople />
                                </div>
                                <div className="searchhot-in1">
                                    <Link style={{ color: "black" }}>Guests</Link>
                                    <Link style={{ color: "gray" }}>2 Adults,0 Children</Link>
                                </div>
                                <div className="f2">
                                    <FaAngleDown />
                                </div>
                            </div>
                            <button className="searchbtn"><CiSearch className="f4" /> Search Hotels</button>
                            <button style={{fontWeight:"bold",fontSize:"18px"}} className="searchbtn2"><CiSearch /></button>
                        </div>
                    </div>
                    <div className="verify-search">
                        <div className="searchhot-in">
                            <div className="f3">
                                <IoShieldCheckmarkOutline />
                            </div>
                            <div className="searchhot-in1">
                                <div>Best Price Gurantee</div>
                                <div>Book at the lowest price</div>
                            </div>
                        </div>
                        <div className="searchhot-in">
                            <div className="f3">
                                <FaRegCalendarCheck />
                            </div>
                            <div className="searchhot-in1">
                                <div>Easy Booking</div>
                                <div>Quick and secure reservation</div>
                            </div>
                        </div>
                        <div className="searchhot-in">
                            <div className="f3">
                                <TfiHeadphoneAlt />
                            </div>
                            <div className="searchhot-in1">
                                <div>24/7 Support</div>
                                <div>We're her to help anytime</div>
                            </div>
                        </div>
                        <div className="searchhot-in">
                            <div className="f3">
                                <CiStar />
                            </div>
                            <div className="searchhot-in1">
                                <div>Trusted by Travelers</div>
                                <div>Thousands of happy guests</div>
                            </div>
                        </div>
                    </div>
                    <div className="home">
                        <div className="Home-head">
                            <div>
                                <div style={{ fontWeight: "bold", fontSize: "30px" }}>
                                    Featured Hotels
                                </div>
                                <div>Our handpicked hotels for a comfortable and memorable stay</div>
                            </div>
                            <div className="home-head-in">
                                <Link className="home-head1" to={"/Hotels"} style={{ textDecoration: "none", color: "black" }}>View All Hotels</Link>
                                <FaArrowRight />
                            </div>
                        </div>
                        <div className="fet-hot">
                            <div className="hotel1">
                                <div className="hotel1-img">
                                    <img className="img2" src={hotel1} alt="hotelimage" />
                                    <button className="like-btn"><CiHeart /></button>
                                    <div className="review">
                                        <FaStar className="star" /> 4.8(1,230)
                                    </div>
                                </div>
                                <div className="hotel1-text">
                                    <div>
                                        <div>Grand Royal Hotel</div>
                                        <div><CiLocationOn /> Delhi,India</div>
                                    </div>
                                    <div>From <span style={{ color: "gold" }}>$120</span>/night</div>
                                </div>
                            </div>

                            <div className="hotel2">
                                <div className="hotel1-img">
                                    <img className="img2" src={hotel2} alt="hotelimage" />
                                    <button className="like-btn"><CiHeart /></button>
                                    <div className="review">
                                        <FaStar className="star" /> 4.8(1,230)
                                    </div>
                                </div>
                                <div className="hotel1-text">
                                    <div>
                                        <div>Mountain View Resort</div>
                                        <div><CiLocationOn /> Mumbai,India</div>
                                    </div>
                                    <div>From <span style={{ color: "gold" }}>$90</span>/night</div>
                                </div>
                            </div>

                            <div className="hotel3">
                                <div className="hotel1-img">
                                    <img className="img2" src={hotel3} alt="hotelimage" />
                                    <button className="like-btn"><CiHeart /></button>
                                    <div className="review">
                                        <FaStar className="star" /> 4.8(1,230)
                                    </div>
                                </div>
                                <div className="hotel1-text">
                                    <div>
                                        <div>Lakeside Hotel</div>
                                        <div><CiLocationOn /> Agra,India</div>
                                    </div>
                                    <div>From <span style={{ color: "gold" }}>$65</span>/night</div>
                                </div>
                            </div>

                            <div className="hotel4">
                                <div className="hotel1-img">
                                    <img className="img2" src={hotel4} alt="hotelimage" />
                                    <button className="like-btn"><CiHeart /></button>
                                    <div className="review">
                                        <FaStar className="star" /> 4.8(1,230)
                                    </div>
                                </div>
                                <div className="hotel1-text">
                                    <div>
                                        <div>Himalayan Retreat</div>
                                        <div><CiLocationOn /> Manali,India</div>
                                    </div>
                                    <div>From <span style={{ color: "gold" }}>$78</span>/night</div>
                                </div>
                            </div>
                        </div>
                    </div>

                    <section>
                        <div className="container">
                            <div className="pdest-head">Popular Destination</div>
                            <div className="pdest-head-in">Explore top destinations and find the beststays for your trip</div>
                            <div className="destination">
                                <div className="dest-im">
                                    <img className="dest-img" src={kathmandu} alt="kathmandu" />
                                    <div className="dest-txt">Kathmandu</div>
                                    <div className="dest-txt2">120+ Hotels</div>
                                </div>

                                <div className="dest-im">
                                    <img className="dest-img" src={pokhara} alt="pokhara" />
                                    <div className="dest-txt">Pokhara</div>
                                    <div className="dest-txt2">95+ Hotels</div>
                                </div>

                                <div className="dest-im">
                                    <img className="dest-img" src={nagarkot} alt="nagarkot" />
                                    <div className="dest-txt">Nagarkot</div>
                                    <div className="dest-txt2">40+ Hotels</div>
                                </div>

                                <div className="dest-im">
                                    <img className="dest-img" src={chitwan} alt="chitwan" />
                                    <div className="dest-txt">Chitwan</div>
                                    <div className="dest-txt2">35+ Hotels</div>
                                </div>
                                <div className="destout">
                                    <img className="offimg" src={offerimg} alt="offerimg" />
                                    <div className="lto">Limited Time Offer</div>
                                    <div className="offer">Up to 30% OFF</div>
                                    <div className="sel-hot">on selected hotels</div>
                                    <Link className="viewoff"><span>View Offers</span><FaArrowRight /></Link>
                                </div>
                            </div>
                        </div>
                    </section>

                    <section>
                        <div className="container">
                            <div className="home-why">
                                <div>
                                    <div style={{ fontWeight: "bold", fontSize: "30px" }}>Why Choose Us?</div>
                                    <div>Here's why travelers choose stayease for their hotel bookings</div>
                                </div>
                                <div className="searchhot-in">
                                    <div className="f3">
                                        <LuBedDouble />
                                    </div>
                                    <div className="searchhot-in1">
                                        <div>Wide Hotel Selection</div>
                                        <div>From budget to luxury stays</div>
                                    </div>
                                </div>

                                <div className="searchhot-in">
                                    <div className="f3">
                                        <BsTag />
                                    </div>
                                    <div className="searchhot-in1">
                                        <div>Exclusive Deals</div>
                                        <div>Special discounts and offers</div>
                                    </div>
                                </div>

                                <div className="searchhot-in">
                                    <div className="f3">
                                        <IoShieldCheckmarkOutline />
                                    </div>
                                    <div className="searchhot-in1">
                                        <div>Secure Payments</div>
                                        <div>Safe and trusted transactions</div>
                                    </div>
                                </div>

                                <div className="searchhot-in">
                                    <div className="f3">
                                        <TfiHeadphoneAlt />
                                    </div>
                                    <div className="searchhot-in1">
                                        <div>24/7 Customer Support</div>
                                        <div>Get help whenever you need</div>
                                    </div>
                                </div>
                            </div>

                        </div>
                    </section>

                </div>
            </main>
        </>
    )
}

export default Home;