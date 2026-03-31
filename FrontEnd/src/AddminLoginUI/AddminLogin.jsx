import React, { useState } from "react";
import "./AddminLogin.css";
import { useNavigate } from "react-router-dom";
import AddminDashbord from "../AddminDashbord/AddminDashbord";
import { LockKeyhole } from "lucide-react";
import axios from "axios";


const AddminLogin = () => {



    const navigate=useNavigate();
    const[formData,setFormData] = useState({
        email:"",
        password:""
    });

    const handlechange = (e)=> {
        const {name,value}= e.target;
        setFormData({...formData,[name]:value});
    }

    const handleSubmit= async (e) =>
    {
        e.preventDefault();
        const data = {
            emailId:formData.email,
            password:formData.password
        }
        try
        {
            const response= await axios.post("http://localhost:8080/adminLogin",data);
            console.log(formData);
            if(response.data === false)
            {
                alert("Invalid login credentials");

                setFormData(false);
                setFormData({
                    email:"",
                    password:""
                })
            }
            else
            {
                alert("Login Successful");
                // handleLogin('admin');
                navigate("/AddminDashbord");

                setFormData(false);
                setFormData({
                    email:"",
                    password:""
                });
                localStorage.setItem("role","Admin");
               

            }
        }
        catch(error)
        {
            console.log("error during login",error);
            alert("An error coccured. please try again");

            setFormData(false);
            setFormData({
            email:"",
            password:""
            });
        }

    }
    return (
        <div className="login-containerAdmin">
            <div className="login-card">
                <h2 className="title"><LockKeyhole/>   Admin Login</h2>


                <form className="login-form0" onSubmit={handleSubmit}>
                    <div className="input-group0">
                        <label> Email ID</label>
                        <input type="text" 
                                id="email" 
                                name="email" 
                                placeholder="Enter Adddmin ID" 
                                onChange={handlechange} 
                                value={formData.email}
                                required/>
                    </div>


                    <div className="input-group0">
                        <label>Password</label>
                        <input type="password" 
                               id="password"
                               name="password"
                               placeholder="Enter Password" 
                               onChange={handlechange} 
                               value={formData.password}
                               maxLength={8}
                               required/>
                    </div>


                    <button type="submit"className="login-btn0">Login</button>


                </form>
            </div>
        </div>
    );
};


export default AddminLogin;