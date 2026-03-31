import axios from "axios";
import ManagerDashbordNav from "../ManagerDashbordNav/ManagerDashbordNav";
import "./BankCustomer.css";
import { useState,useEffect } from "react";
import { useNavigate } from "react-router-dom";


function BankCustomer() {
  const [accountNumber, setAccountNumber] = useState("");
  const [showUpdate, setShowUpdate] = useState(false);
  const [selectedCustomer, setSelectedCustomer] = useState(null);
  
  const navigate = useNavigate();

  const [customers, setCustomers] = useState([]);
  
  const[bankName,setBankName]=useState("");
  const[bankIFSC,setBankIFSC]=useState("");

  const fetchBankName = async (email) => {
    try 
    {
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
        accType:"",
        bankName:bankName,
        bankIFSC:bankIFSC
    });

  
    const handlechange = (e)=> {
        const {name,value}= e.target;
        setFormData((prev)=> ({...prev,[name]:value}));
    }

  useEffect(() => {
    const storedBank = localStorage.getItem("bankName");
    setBankName(storedBank);
  }, []);


    useEffect(() => {
        if (bankName) {
            fetchBankIFSC();
        }
    }, [bankName]);

  useEffect(() => {
    if (!bankName) return;

    setCustomers([]);

    axios
      .get(`http://localhost:8080/getCustomersByBankName/${bankName}`)
      .then((response) => {
        setCustomers(response.data);
      })
      .catch((error) => {
        console.error("Error fetching customers:", error);
      });
  }, [bankName]);

   const UpdateCustomer=()=>{
      navigate("/UpdateCustomer");
   }

useEffect(() => {
  if (selectedCustomer) {
    setFormData({
      name: selectedCustomer.name || "",
      age: selectedCustomer.age || "",
      email: selectedCustomer.email || "",
      password: selectedCustomer.password || "",
      gender: selectedCustomer.gender || "",
      contact: selectedCustomer.contact || "",
      city: selectedCustomer.city || "",
      pincode: selectedCustomer.pincode || "",
      street: selectedCustomer.street || "",
      accType: selectedCustomer.accType || ""
    });
  }
}, [selectedCustomer]);

const handleUpdateSubmit = async (e) => {
  e.preventDefault();

  const payload = {
    ...formData,
    bankName,
    bankIFSC
  };
  try {
    const response = await axios.put(
      `http://localhost:8080/updateCustomer/${accountNumber}`,
      payload
    );

    alert(response.data);

    // close update form
    setShowUpdate(false);

    // refresh table
    const refreshed = await axios.get(
      `http://localhost:8080/getCustomersByBankName/${bankName}`
    );
    setCustomers(refreshed.data);

  } catch (error) {
    console.error("Update failed", error);
    alert("Customer update failed");
  }
};


  return (

    <div className="accounts-page">
      <div className="accounts-card">
        <h2 className="accounts-title">Bank Customer</h2>

        {/* Search Section
        <div className="search-bar">
          <label>Account Number</label>
          <input type="text" placeholder="123" />
          <button className="search-btn">Search</button>
        </div> */}

        {/* Table */}
        <table className="accounts-table">
          <thead>
            <tr>
              <th>Customer Name</th>
              <th>Bank Name</th>
              <th>Email</th>
              <th>Password</th>
              <th>Gender</th>
              <th>Age</th>
              <th>Contact No</th>
              <th>City</th>
              <th>Pincode</th>
              <th>Street</th>
              <th>     </th>
            </tr>
          </thead>

          <tbody>
          {customers.map((customer,index) =>(
            <tr key={index}>
              <td>{customer.name}</td>
              <td>{customer.bankName}</td>
              <td>{customer.email}</td>
              <td>{customer.password}</td>
              <td>{customer.gender}</td>
              <td>{customer.age}</td>
              <td>{customer.contact}</td>
              <td>{customer.city}</td>
              <td>{customer.pincode}</td>
              <td>{customer.street}</td>
              <td>
                <button
                  className="action-btn"
                  onClick={() => {
                    setSelectedCustomer(customer);
                    setAccountNumber(customer.accountNumber);
                    setShowUpdate(true);
                  }}
                >
                  Edit
                </button>
              </td>
            </tr>
          ))}
          </tbody>
        </table>
      </div>
              {showUpdate && (
                  <div className="register-page1">
            <div className="card">
                <div className="card-header">Update Customer Details</div>

                <form className="form-grid"  onSubmit={handleUpdateSubmit} >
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
                                >Update Customer</button>
                    </div>
                </form>
            </div>
        </div>
        )}
    </div>
    
  );
}

export default BankCustomer;
