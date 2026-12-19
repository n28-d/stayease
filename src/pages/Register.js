import "./Register.css";
import { IoMailOutline } from "react-icons/io5";
import { CiLock } from "react-icons/ci";
import { GoPerson } from "react-icons/go";
import { FaPhone } from "react-icons/fa6";
import { Link } from "react-router-dom";
import logo from "../assets/logo.png"

function Login() {
    return (
        <>
            <section>
                <div className="register-page">
                    <div className="register-box">
                        <img className="logo" src={logo} alt="logo"></img>
                        <h1 style={{color:"#FFFFFF"}}>Stay<span style={{color:"#FFC83D"}}>Ease</span></h1>
                        <h2 style={{color:"#FFFFFF"}}>Create an account</h2>
                        <div style={{color:"#FFFFFF"}}>join stayEase and book your perfect stay</div>
                        <div className="bin">
                        <div className="box-sep">
                        <div className="name"><GoPerson className="m-logo" /><input type="text" placeholder="name" /></div>
                        <div className="mail"><IoMailOutline className="m-logo" /><input type="text" placeholder="Email"></input></div>
                        </div>

                         <div className="box-sep">
                             <div className="phone"><FaPhone className="m-logo" /><input type="text" placeholder="phone number" /></div>
                             <div className="uname"><GoPerson className="m-logo" /><input type="text" placeholder="username" /></div>
                         </div>

                         <div className="box-sep">
                        <div className="pass"><CiLock className="m-logo" /><input type="password" placeholder="Enter password" /></div>
                        <div className="cpass"><CiLock className="m-logo" /><input type="password" placeholder="Confirm password" /></div>
                        </div>
                        <label><input type="checkbox" /><span style={{color:"#FFFFFF"}}>I agree to the <Link style={{color:"#D4AF37",textDecoration:"none"}}>Terms & conditions</Link> and <Link style={{color:"#D4AF37",textDecoration:"none"}}>privacy policy</Link></span></label>
                        <button className="logbt"><Link style={{textDecoration:"none",color:"black"}} to={"/Login"}>Sign Up</Link></button>
                        <div className="acc" style={{color:"white"}}>Already have an account?<Link style={{color:"#D4AF37"}} to={"/Login"}>Login</Link></div>
                    </div>
                    </div>
                </div>
            </section>
        </>
    )
}

export default Login;