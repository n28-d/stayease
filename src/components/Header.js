
import { Link } from "react-router-dom";
import "./Header.css"
import { FaBed } from "react-icons/fa";
import { GiHamburgerMenu } from "react-icons/gi";

function Header() {
    return (
        <>
            <header>
                <div className="container">
                    <div className="header">
                        <div className="logo">
                            <Link><h1 style={{ display: "flex", alignItems: "center", gap: "4px" }}><FaBed className="icon" />StayEase</h1></Link>
                        </div>

                        <div className="ham">
                            <div><GiHamburgerMenu /></div>
                        </div>

                        <div className="nav-out">
                            <div className="nav-in">
                                <div className="nav">
                                    <Link to={"/"}>Home</Link>
                                    <Link to={"/Hotels"}>Hotels</Link>
                                    <Link to={"/About"}>About</Link>
                                    <Link to={"/Contact"}>Contact</Link>
                                </div>

                                <div className="headbtn">
                                    <Link className="headbtninner" to={"/"}>Login</Link>
                                    <Link className="headbtninner2" to={"/"}>Sign Up</Link>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

            </header>
        </>
    )
}

export default Header;
