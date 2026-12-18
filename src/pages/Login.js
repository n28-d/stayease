import "./Login.css";
import { IoMailOutline } from "react-icons/io5";
import { CiLock } from "react-icons/ci";

function Login() {
    return (
        <>
            <section>
                <div className="login-page">
                    <div className="login-box">
                        <div className="mail"><IoMailOutline className="m-logo"/><input type="text" placeholder="Email"></input></div>
                        <div className="pass"><CiLock className="m-logo" /><input type="password" placeholder="Enter password" /></div>
                    </div>
                </div>
            </section>
        </>
    )
}

export default Login;