import "./AllBanks.css";
import AddminDashbordNav from "../AddminDashbordNav/AddminDashbordNav";
import { useEffect, useState } from "react";
import axios from "axios";

function AllBanks() {

  const[banks,setBanks]=useState([]);

   useEffect(() => {
    axios.get("http://localhost:8080/getAllBanks")
      .then((response) => {
        setBanks(response.data);
      })
      .catch((error) => {
        console.error(error);
      });
  }, []);

  return (

    <div className="banks-container">
        
      <div className="banks-header">All Banks</div>

      <table className="banks-table">
        <thead>
          <tr>
            <th>Manager</th>
            <th>Bank Name</th>
            <th>IFSC Code</th>
            <th>Email</th>
            <th>Bank Contact Number</th>
            <th>Address</th>
            <th>Country</th>
            <th>Currency</th>
          </tr>
        </thead>

        <tbody>
          {banks.map((bank,index) =>(
            <tr key={index}>
              <td>{bank.manager}</td>
              <td>{bank.name}</td>
              <td>{bank.code}</td>
              <td>{bank.email}</td>
              <td>{bank.contact}</td>
              <td>{bank.address}</td>
              <td>{bank.country}</td>
              <td>{bank.currency}</td>
            </tr>
          ))}


        </tbody>
      </table>
    </div>
  );
}

export default AllBanks;