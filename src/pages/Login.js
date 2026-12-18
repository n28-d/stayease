import "./Login.css";
import { IoMailOutline } from "react-icons/io5";
import { CiLock } from "react-icons/ci";
import { Link } from "react-router-dom";
import logo from "../assets/logo.png"

function Login() {
    return (
        <>
            <section>
                <div className="login-page">
                    <div className="login-box">
                        <img src={logo} alt="logo"></img>
                        <div className="mail"><IoMailOutline className="m-logo" /><input type="text" placeholder="Email"></input></div>
                        <div className="pass"><CiLock className="m-logo" /><input type="password" placeholder="Enter password" /></div>
                        <div className="rf">
                           <div><label className="remember"> <input type="checkbox" /><span>Remember me</span></label></div>
                            <div><Link>Forget password?</Link></div>
                        </div>
                        <button className="logbt">Login</button>
                    </div>
                </div>
            </section>
        </>
    )
}

export default Login;