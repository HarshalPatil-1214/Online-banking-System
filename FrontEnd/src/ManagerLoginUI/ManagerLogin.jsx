import React from "react";
import "./ManagerLogin.css";
import { useNavigate } from "react-router-dom";
import { useState } from "react";
import axios from "axios";

export const setEmailId = (email) => {
    localStorage.setItem("managerEmail", email);
};

export const getEmailId = () => {
    return localStorage.getItem("managerEmail");
};



const ManagerLogin = () => {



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
        
        console.log("Form Data...!",data);
        
        try
        {
            const response= await axios.post("http://localhost:8080/managerLogin",data);
            console.log(response);
            if (response.data !== false) {
                setEmailId(formData.email);
                navigate("/ManagerDashbord");
            }
            else {
                alert("Login Successful");

                setEmailId(formData.email); // ✅ store email safely

                navigate("/ManagerDashbord");

                setFormData({
                    email: "",
                    password: ""
                });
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
        <div className="login-containerManager">
            <div className="login-cardd">
                <h2 className="title">Manager Login</h2>


                <form className="login-form1" onSubmit={handleSubmit}>
                    <div className="input-group1">
                        <label> Manager ID</label>
                        <input type="text" 
                                id="email" 
                                name="email" 
                                placeholder="Enter Adddmin ID" 
                                onChange={handlechange} 
                                value={formData.email}
                                required />
                    </div>


                    <div className="input-group1">
                        <label>Password</label>
                        <input type="password" 
                               id="password"
                               name="password"
                               placeholder="Enter Password" 
                               onChange={handlechange} 
                               value={formData.password}
                               maxLength={8}
                               required />
                    </div>


                    <button type="submit" className="login-btn1"
                    onClick={()=>{
                        setEmailId(formData.email);
                        console.log("email id set",formData.email);
                    }}
                    >Login</button>

                </form>
            </div>
        </div>
    );
};


export default ManagerLogin;