
import "./RegisterCustomer.css";
import { useNavigate } from "react-router-dom";
import { useState,useEffect } from "react";
import axios from "axios";
import {getEmailId}  from "../../ManagerLoginUI/ManagerLogin";


const RegisterCustomer = () => {
    
    const navigate=useNavigate();

    const[bankName,setBankName]=useState("");
    const[bankIFSC,setBankIFSC]=useState("");

    const fetchBankName = async (email) => {
        try {
            const response = await axios.get(
                "http://localhost:8080/getBankNameFromManagerEmail",
                { params: { email } }
            );

            setBankName(response.data);

            localStorage.setItem("bankName", response.data);
            console.log("hello bank  ",localStorage.getItem("bankName"));


        } catch (error) {
            console.error("Error fetching bank name", error);
        }
    };

    
    const fetchBankIFSC = async () => {
        try {
            const response = await axios.get(`http://localhost:8080/getIFSCFromBankName/${bankName}`);

            console.log("bank IFSC is", response.data);

            setBankIFSC(response.data);


        } catch (error) {
            console.error("Error fetching bank name", error);
        }
    };
    
    useEffect(() => {
        const email = getEmailId(); // now comes from localStorage
        if (email) {
            fetchBankName(email);
        }
    }, []);

    useEffect(() => {
        if (bankName) {
            fetchBankIFSC();
        }
    }, [bankName]);

    const [formData,setFormData]=useState({
        name:"",
        age:"",
        email:"",
        password:"",
        gender:"",
        contact:"",
        city:"",
        pincode:"",
        street:"",
        accType:""
    });

    const handlechange = (e)=> {
        const {name,value}= e.target;
        setFormData((prev)=> ({...prev,[name]:value}));
    }

    const handleSubmit = async (e) =>
    {
        if (!bankName || !bankIFSC) {
        alert("Please wait, bank details are loading");
        return;
        }
        e.preventDefault();

        const data={
            name:formData.name,
            email:formData.email,
            password:formData.password,
            bankName:bankName,
            bankIFSC:bankIFSC,
            gender:formData.gender,
            contact:formData.contact,
            age:formData.age,
            city:formData.city,
            pincode:formData.pincode,
            street:formData.street,
            accType:formData.accType

        }

        console.log(data);
        console.log("email form login manager",getEmailId());

        try
        {
            const response= await axios.post("http://localhost:8080/addCustomer",data);
            console.log(data);
            if(response.data === "inserted")
            {
                alert("Customer Registered Successfully ✅");
                navigate("/ManagerDashbord");

                setFormData(false);
                setFormData({
                    name:"",
                    age:"",
                    email:"",
                    password:"",
                    gender:"",
                    contact:"",
                    city:"",
                    pincode:"",
                    street:"",
                    accType:""
                })

            }
            else
            {

                alert("Customer already exists ⚠️");
                // handleLogin('admin');
                navigate("/ManagerDashbord");

                setFormData(false);
                setFormData({
                    name:"",
                    age:"",
                    email:"",
                    password:"",
                    gender:"",
                    contact:"",
                    city:"",
                    pincode:"",
                    street:"",
                    accType:""
                });

            }
        }
        catch(error)
        {
            alert("Unexpected response from server");

            setFormData(false);
            setFormData({
                name:"",
                age:"",
                email:"",
                password:"",
                gender:"",
                contact:"",
                city:"",
                pincode:"",
                street:"",
                accType:""
            });
        }

    }
    const AllCustomer=()=>{
        //("/AllCustomer");
    }
    return (
        <div className="register-page1">
            <div className="card">
                <div className="card-header">Register Customer</div>

                <form className="form-grid" onSubmit={handleSubmit}>
                    <div className="form-group">
                        <label>Name</label>
                        <input type="text"
                                id="name"
                                name="name"
                                placeholder="Enter Name"
                                onChange={handlechange} 
                                value={formData.name}
                                required  />
                    </div>

                    <div className="form-group">
                        <label>Age</label>
                        <input type="number"
                                id="age"
                                name="age"
                                placeholder="Enter Age"
                                onChange={handlechange} 
                                value={formData.age}
                                required />
                    </div>

                    <div className="form-group">
                        <label>Email Id</label>
                        <input type="text"
                                id="email"
                                name="email"
                                placeholder="Enter email"
                                onChange={handlechange} 
                                value={formData.email}
                                required  />
                    </div>


                    <div className="form-group">
                        <label>Password</label>
                        <input type="password"
                                id="password"
                                name="password"
                                placeholder="Enter password"
                                onChange={handlechange} 
                                value={formData.password}
                                maxLength={8}
                                required  />
                    </div>

                    <div className="form-group">
                        <label>Bank</label>
                        <input  type="text"
                                name="bankName"
                                value={bankName}
                                required
                                readOnly/>
                    </div>

                    <div className="form-group">
                        <label>Bank IFSC</label>
                        <input  type="text"
                                name="bankIFSC"
                                value={bankIFSC}
                                required
                                readOnly/>
                    </div>


                    <div className="form-group">
                        <label>User Gender</label>
                        <select name="gender"
                                onChange={handlechange}
                                value={formData.gender}
                                required>
                            <option value={""}>Select Gender</option>
                            <option value={"Male"}>Male</option>
                            <option value={"Female"}>Female</option>
                        </select>
                    </div>


                    <div className="form-group">
                        <label>Contact No</label>
                        <input type="text"
                                id="contact"
                                name="contact"
                                placeholder="Enter Contact"
                                onChange={handlechange} 
                                value={formData.contact}
                                maxLength={10}
                                required />
                    </div>




                    <div className="form-group">
                        <label>City</label>
                        <input type="text"
                                id="city"
                                name="city"
                                placeholder="Enter City"
                                onChange={handlechange} 
                                value={formData.city} 
                                required />
                    </div>


                    <div className="form-group">
                        <label>Pincode</label>
                        <input type="text"
                                id="pincode"
                                name="pincode" 
                                placeholder="Enter Pincode" 
                                onChange={handlechange} 
                                value={formData.pincode}
                                maxLength={6}
                                required />
                    </div>

                    <div className="form-group ">
                        <label>Street</label>
                        <textarea id="street"
                                 name="street" 
                                 placeholder="Enter Street"
                                 onChange={handlechange} 
                                value={formData.street}
                                required></textarea>
                    </div>

                    <div className="form-group">
                        <label>Account Type</label>
                        <select name="accType"
                                onChange={handlechange}
                                value={formData.accType}
                                required>
                            <option value={""}>Select Account Type</option>
                            <option value={"Saving"}>Saving</option>
                            <option value={"Current"}>Current</option>
                        </select>
                    </div>


                    <div className="form-group full center">
                       <button type="submit"
                                className="register-btn"
                                disabled={!bankName || !bankIFSC}
                                >Register Customer</button>
                    </div>
                </form>
            </div>
        </div>
    );
};


export default RegisterCustomer;