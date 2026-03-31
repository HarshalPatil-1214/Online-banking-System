
import { useState } from "react";
import RegisterCustomer from "../RegisterCustomer/RegisterCustomer";

import "./ManagerDashbordNav.css";
import { Link, useNavigate } from "react-router-dom";
import AllBankTransaction from "../../AddminDashbord/AllBankTransactions/AllBankTransaction";
import BankCustomer from "../BankCustomer/BankCustomer";
import AllBankAccounts1 from "../AllBankAccounts1/AllBankAccounts1";

function ManagerDashbordNav() {

    const[activePage,setActivePage]=useState("Homepage");
    const navigate=useNavigate();

    const renderPage=()=>{
        // if(activePage === "Homepage") return <Homepage/> 
        if(activePage === "RegisterCustomer")return <RegisterCustomer/>;
        if(activePage === "BankAccounts") return <AllBankAccounts1/>;
        if(activePage === "BankCustomer") return <BankCustomer/>;
        if(activePage === "CustomerTransaction") return <AllBankTransaction/>;
    }

    const handleManagerLogout=()=>{
        
        localStorage.clear();
        navigate("/ManagerLogout");
    }

    return (
        <div className="outerdiv1">
            <nav className="navbar1">
                <div className="logoAndProName">
                    <div className="logo"><img src="src/assets/Untitled.png" alt="logo" />
                    </div>
                    <div className="ProjectName">Online Banking System</div>
                </div>

                <div className="functiondiv1">
                    <ul className="nav-links">

                        <li onClick={()=> setActivePage("RegisterCustomer")}>Register Customer</li>
                        <li onClick={()=> setActivePage("BankAccounts")}>Bank Accounts</li>
                        <li onClick={()=> setActivePage("BankCustomer")}>Bank Customer</li>
                        <li onClick={()=> setActivePage("CustomerTransaction")}>Customer Transaction</li>
                        <li onClick={handleManagerLogout}>Logout</li>
                    </ul>
                </div>
            </nav>
            <div className="ComponentDiv1">
            
                 {
                     renderPage()
                 }
             </div>
        </div>

    );
}

export default ManagerDashbordNav;
