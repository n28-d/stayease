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
                        <img className="logo" src={logo} alt="logo"></img>
                        <h1 style={{color:"#FFFFFF"}}>Stay<span style={{color:"#FFC83D"}}>Ease</span></h1>
                        <div className="bin">
                        <div className="mail"><IoMailOutline className="m-logo" /><input type="text" placeholder="Email"></input></div>
                        <div className="pass"><CiLock className="m-logo" /><input type="password" placeholder="Enter password" /></div>
                        <div className="rf">
                           <label className="remember"> <input type="checkbox" /><span>Remember me</span></label>
                            <Link className="forget">Forget password?</Link>
                        </div>
                        <button className="logbt"><Link style={{textDecoration:"none",color:"black"}} to={"/Home"}>Login</Link></button>
                    </div>
                    </div>
                </div>
            </section>
        </>
    )
}

export default Login;