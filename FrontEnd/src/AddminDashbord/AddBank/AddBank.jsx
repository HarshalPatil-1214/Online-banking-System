import "./AddBank.css";
import AddminDashbordNav from "../AddminDashbordNav/AddminDashbordNav";
import { useEffect, useState } from "react";
import { Currency } from "lucide-react";
import axios from "axios";

function AddBank() {

    const[managerName,setManagerName] = useState([]);
        const [formData,setFormData]=useState({
            name:"",
            email:"",
            code:"",
            manager:"",
            address:"",
            contact:"",
            country:"",
            currency:""
        });
    const handlechange = (e)=> {
        const {name,value}= e.target;
        setFormData((prev)=> ({...prev,[name]:value}));
    }

    const fetchManagers= async() => {
        const response = await axios.get("http://localhost:8080/getAllManagers");
        setManagerName(response.data);
    }

    useEffect(()=> {
        fetchManagers();
    },[]);

    const handleSubmit = async (e) =>
    {
        e.preventDefault();

        const data={
            name:formData.name,
            email:formData.email,
            code:formData.code,
            manager:formData.manager,
            address:formData.address,
            contact:formData.contact,
            country:formData.country,
            currency:formData.currency

        }

        console.log(data);

        try
        {
            const response= await axios.post("http://localhost:8080/addBank",data);
            console.log(data);
            if(response.data === "inserted")
            {
                alert("Bank is Assign successful");

                setFormData(false);
                setFormData({
                    name:"",
                    email:"",
                    code:"",
                    manager:"",
                    address:"",
                    contact:"",
                    country:"",
                    currency:""
                })

            }
            else
            {

                alert("Bank already added");
                // handleLogin('admin');
                navigate("/AddminDashbord");

                setFormData(false);
                setFormData({
                    name:"",
                    email:"",
                    code:"",
                    manager:"",
                    address:"",
                    contact:"",
                    country:"",
                    currency:""
                });

            }
        }
        catch(error)
        {
            console.log("error during login",error);
            alert("Bank already added");

            setFormData(false);
            setFormData({
                name:"",
                email:"",
                code:"",
                manager:"",
                address:"",
                contact:"",
                country:"",
                currency:""
            });
        }

    }
    return (
        
            <div className="register-bank-page">
                <div className="bank-card">
                    <div className="bank-card-header">
                        <h2>Add Bank</h2>
                    </div>

                    <form className="bank-form"  onSubmit={handleSubmit}>
                        <div className="form-row">
                            <div className="form-group">
                                <label>Bank Name</label>
                                <input  type="text"
                                        id="name"
                                        name="name"
                                        placeholder="Enter Name"
                                        onChange={handlechange} 
                                        value={formData.name}
                                        required />
                            </div>

                            <div className="form-group">
                                <label>IFSC Code</label>
                                <input  type="text"
                                        id="code"
                                        name="code"
                                        onChange={handlechange} 
                                        value={formData.code}
                                        required />
                            </div>
                        </div>

                        <div className="form-row">
                            <div className="form-group">
                                <label>Bank Manager</label>
                                <select type="text"
                                        id="manager"
                                        name="manager"
                                        onChange={handlechange} 
                                        value={formData.manager}
                                        required>
                                    <option value="">Select Bank Manager</option>

                                    {managerName.map((X,index) => (
                                        <option key={`${X.managerName}-${index}`} value={X.name}>{X.name}</option>
                                    ))}
                                </select>
                            </div>

                            <div className="form-group">
                                <label>Bank Email</label>
                                <input  type="text"
                                        id="email"
                                        name="email"
                                        onChange={handlechange} 
                                        value={formData.email}
                                        required />
                            </div>
                        </div>

                        <div className="form-row">
                            <div className="form-group">
                                <label>Bank Address</label>
                                <textarea   rows="3"
                                            type="text"
                                            id="address"
                                            name="address"
                                            onChange={handlechange} 
                                            value={formData.address}
                                            required ></textarea>
                            </div>
                        


                            <div className="form-group">
                                <label>Phone Number</label>
                                <input  type="text"
                                        id="contact"
                                        name="contact"
                                        onChange={handlechange} 
                                        value={formData.contact}
                                        maxLength={10}
                                        required />
                           
                            </div>
                        </div>
                        <div className="form-row">
                            <div className="form-group">
                                <label>Country</label>
                                <input  type="text"
                                        id="country"
                                        name="country"
                                        onChange={handlechange} 
                                        value={formData.country}
                                        required />
                            </div>
                        

                        
                            <div className="form-group">
                                <label>Currency</label>
                                <input  type="text"
                                        id="currency"
                                        name="currency"
                                        onChange={handlechange} 
                                        value={formData.currency}
                                        required/>
                            </div>
                        </div>

                        <div className="btn-wrapper">
                            <button type="submit">Register Bank</button>
                        </div>
                    </form>
                </div>
            </div>
        
    );
}

export default AddBank;
