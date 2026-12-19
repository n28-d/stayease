
import { Link } from "react-router-dom";
import "./Header.css"
import logo from "../assets/logo.png"
import { GiHamburgerMenu } from "react-icons/gi";

function Header() {
    return (
        <>
            <header>
                <div className="container">
                    <div className="header">
                        <div className="logo">
                            <Link><h1 style={{ display: "flex", alignItems: "center", gap: "4px" }}><img className="icon" src={logo} alt="logo"></img>Stay<span style={{color:"#FFC83D"}}>Ease</span></h1></Link>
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
                                    <Link to={"/Login"} className="headbtninner">Login</Link>
                                    <Link to={"/Register"} className="headbtninner2" >Sign Up</Link>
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
