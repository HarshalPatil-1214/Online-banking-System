import AddminDashbordNav from "../AddminDashbordNav/AddminDashbordNav";
import "./AllManager.css";
import { useState } from "react";
import axios from "axios";
import { useEffect } from "react";

function AllManager() {
    const[managers,setManagers]=useState([]);

   useEffect(() => {
    axios.get("http://localhost:8080/getAllManagers")
      .then((response) => {
        setManagers(response.data);
      })
      .catch((error) => {
        console.error(error);
      });
  }, []);
  return (
    <div className="customers-page">
      
      {/* Page Title */}
      <div className="page-header">
        <h2>All Bank Managers</h2>
      </div>

      {/* Search Section */}
      <div className="search-section">
        <input
          type="text"
          placeholder="Enter Manager name..."
        />
        <button>Search</button>
      </div>

      {/* Customers Table */}
      <div className="table-container">
        <table>
          <thead>
            <tr>
              <th>Manager Name</th>
              <th>Email</th>
              <th>Password</th>
              <th>Gender</th>
              <th>Contact</th>
              <th>Street</th>
              <th>City</th>
              <th>Pincode</th>
              <th>Address</th>
            </tr>
          </thead>

          <tbody>
          {managers.map((manager,index) =>(
            <tr key={index}>
              <td>{manager.name}</td>
              <td>{manager.emailId}</td>
              <td>{manager.password}</td>
              <td>{manager.gender}</td>
              
              <td>{manager.contact}</td>
              <td>{manager.age}</td>
              <td>{manager.city}</td>
              <td>{manager.pincode}</td>
              <td>{manager.street}</td>
            </tr>
          ))}
          </tbody>
        </table>
      </div>

    </div>
    
  );
}

export default AllManager;
