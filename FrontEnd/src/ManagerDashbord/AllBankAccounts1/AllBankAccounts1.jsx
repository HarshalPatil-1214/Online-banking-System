import axios from "axios";
import ManagerDashbordNav from "../ManagerDashbordNav/ManagerDashbordNav";
import "./AllBankAccount1.css";
import { useState,useEffect } from "react";

function AllBankAccounts1() {

  const[customers,setCustomers]=useState([]);

   const bankName =localStorage.getItem("bankName");

   useEffect(() => {
    axios.get(`http://localhost:8080/getCustomersByBankName/${bankName}`)
      .then((response) => {
        console.log(response.data);
        setCustomers(response.data);
      })
      .catch((error) => {
        console.error(error);
      });
  }, []);

        const handleDelete = async (accountNumber) => {
        const confirmDelete = window.confirm(
          `Are you sure you want to delete account ${accountNumber}?`
        );

        if (!confirmDelete) return;

        try {
          await axios.delete(
            `http://localhost:8080/deleteCustomer/${accountNumber}`
          );

          alert("Account deleted successfully");

          // 🔄 remove deleted record from UI
          setCustomers((prevCustomers) =>
            prevCustomers.filter(
              (customer) => customer.accountNumber !== accountNumber
            )
          );

        } catch (error) {
          console.error("Delete failed", error);
          alert("Failed to delete account");
        }
      };
  return (

    <div className="accounts-page">
      <div className="accounts-card">
        <h2 className="accounts-title">All Bank Accounts</h2>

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
              <th>Account No.</th>
              <th>IFSC Code</th>
              <th>Account Type</th>
              <th>Remove Account</th>
            </tr>
          </thead>

          <tbody>
          {customers.map((customer,index) =>(
            <tr key={index}>
              <td>{customer.name}</td>
              <td>{customer.bankName}</td>
              <td>{customer.accountNumber}</td>
              <td>{customer.bankIFSC}</td>
              <td>{customer.accType}</td>
              <td><button
              className="action-btn"
              onClick={() => handleDelete(customer.accountNumber)}>Delete</button></td>
            </tr>
          ))}
          </tbody>
        </table>
      </div>
    </div>
    
  );
}

export default AllBankAccounts1;
