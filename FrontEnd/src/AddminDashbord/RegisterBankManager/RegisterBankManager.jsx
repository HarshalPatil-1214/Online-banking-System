
import "./RegisterBankManager.css";
import AddminDashbordNav from "../AddminDashbordNav/AddminDashbordNav";
import { useNavigate } from "react-router-dom";
import { useState } from "react";
import axios from "axios";



const RegisterBankManager = () => {
    const navigate=useNavigate();
    const [formData,setFormData]=useState({
        name:"",
        email:"",
        password:"",
        gender:"",
        contact:"",
        age:"",
        city:"",
        pincode:"",
        street:""
    });

    const handlechange = (e)=> {
        const {name,value}= e.target;
        setFormData((prev)=> ({...prev,[name]:value}));
    }

    const handleSubmit = async (e) =>
    {
        e.preventDefault();

        const data={
            name:formData.name,
            emailId:formData.email,
            password:formData.password,
            gender:formData.gender,
            contact:formData.contact,
            age:formData.age,
            city:formData.city,
            pincode:formData.pincode,
            street:formData.street

        }

        console.log(data);

        try
        {
            const response= await axios.post("http://localhost:8080/addManager",data);
            console.log(data);
            if(response.data === "inserted")
            {
                alert("manager already added");

                setFormData(false);
                setFormData({
                name:"",
                email:"",
                password:"",
                gender:"",
                contact:"",
                age:"",
                city:"",
                pincode:"",
                street:""
                })

            }
            else
            {

                alert("Manager Register Successful");
                // handleLogin('admin');
                navigate("/AddminDashbord");

                setFormData(false);
                setFormData({
                name:"",
                email:"",
                password:"",
                gender:"",
                contact:"",
                age:"",
                city:"",
                pincode:"",
                street:""
                });

            }
        }
        catch(error)
        {
            alert("manager already added");

            setFormData(false);
            setFormData({
            name:"",
            email:"",
            password:"",
            gender:"",
            contact:"",
            age:"",
            city:"",
            pincode:"",
            street:""
            });
        }

    }
    const addBank=()=>{
        navigate("/AddBank");
    }
    return (
        <div className="register-pagee">
            <div className="card">
                <div className="card-header">Register Bank Manager</div>

                <form onSubmit={handleSubmit} className="form-grid">
                    <div className="form-group">
                        <label>Name</label>
                        <input  type="text"
                                id="name"
                                name="name"
                                placeholder="Enter Name"
                                onChange={handlechange} 
                                value={formData.name}
                                required />
                    </div>


                    <div className="form-group">
                        <label>Email Id</label>
                        <input type="email"
                               id="email"
                               name="email"
                               placeholder="Enter Email"
                                onChange={handlechange} 
                                value={formData.email}
                                required
                                />
                    </div>


                    <div className="form-group">
                        <label>Password</label>
                        <input  type="password"
                                id="password"
                                name="password"
                                placeholder="Enter Password"
                                onChange={handlechange} 
                                value={formData.password}
                                maxLength={8}
                                required />
                    </div>


                    <div className="form-group">
                        <label>User Gender</label>
                        <select name="gender"
                                onChange= {handlechange} 
                                value={formData.gender} 
                                required>
                            <option value={""}>Select Gender</option>
                            <option value={"Male"}>Male</option>
                            <option value={"Female"}>Female</option>

                        </select>
                    </div>


                    <div className="form-group">
                        <label>Contact No</label>
                        <input  type="text"
                                id="contact"
                                name="contact"
                                placeholder="Enter Contact"
                                onChange={handlechange} 
                                value={formData.contact}
                                maxLength={10}
                                required
                                />
                    </div>


                    <div className="form-group">
                        <label>Age</label>
                        <input  type="number"
                                id="age"
                                name="age"
                                placeholder="Enter Age"
                                onChange={handlechange} 
                                value={formData.age}
                                required
                                />
                    </div>

                    <div className="form-group">
                        <label>City</label>
                        <input  type="text"
                                id="city"
                                name="city"
                                placeholder="Enter City"
                                onChange={handlechange} 
                                value={formData.city} 
                                required/>
                    </div>


                    <div className="form-group">
                        <label>Pincode</label>
                        <input  type="text"
                                id="pincode"
                                name="pincode" 
                                placeholder="Enter Pincode" 
                                onChange={handlechange} 
                                value={formData.pincode}
                                maxLength={6}
                                required/>
                    </div>

                    <div className="form-group full">
                        <label>Street</label>
                        <textarea id="street"
                                 name="street" 
                                 placeholder="Enter Street"
                                 onChange={handlechange} 
                                value={formData.street}
                                required></textarea>
                    </div>


                    <div className="form-group full center">
                        <button type="submit">Register User</button>
                    </div>
                </form>
            </div>
        </div>
    );
};


export default RegisterBankManager;