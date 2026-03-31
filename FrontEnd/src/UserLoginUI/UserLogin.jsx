import React from "react";
import "./UserLogin.css";
import { useNavigate } from "react-router-dom";


const UserLogin = () => {
    const navigate=useNavigate();

    const handleUserLogin=()=>{
        
        navigate("/UserDashbord");
    }
    return (
        <div className="login-containerUser">
            <div className="login-card">
                <h2 className="title">User Login</h2>


                <form className="login-form2">
                    <div className="input-group2">
                        <label>User ID</label>
                        <input type="text" placeholder="Enter User ID" />
                    </div>


                    <div className="input-group2">
                        <label>Password</label>
                        <input type="password" placeholder="Enter Password" />
                    </div>


                    <button type="submit" onClick={handleUserLogin} className="login-btn2">Login</button>


                    <div className="extra-links">
                        <a href="#">Forgot Password?</a>
                        <a href="#">New User? Register</a>
                    </div>
                </form>
            </div>
        </div>
    );
};


export default UserLogin;