
import { useState } from "react";
import "./UserDashbordNav.css";
import { Link, useNavigate } from "react-router-dom";
import AllBankTransaction from "../../AddminDashbord/AllBankTransactions/AllBankTransaction";
import TransferMoney from "../TransferMoney/TransferMoney";
import BankAccount from "../BankAccount/BnakAccount";


function UserDashbordNav() {

    const[activePage,setActivePage]=useState("Homepage");
    const navigate=useNavigate();

    const renderPage=()=>{
        // if(activePage === "Homepage") return <Homepage/> 
        if(activePage === "MoneyTransfer")return <TransferMoney/>;
        if(activePage === "BankAccount") return <BankAccount/>;
        if(activePage === "TransactionHistory") return <AllBankTransaction/>;
    }

    const handleUserLogout=()=>{
        
        navigate("/UserLogout");
    }

    return (
        <div className="outerdiv2">
            <nav className="navbar2">
                <div className="logoAndProName">
                    <div className="logo"><img src="src/assets/Untitled.png" alt="logo" />
                    </div>
                    <div className="ProjectName">Online Banking System</div>
                </div>

                <div className="functiondiv2">
                    <ul className="nav-links">

                        <li onClick={()=> setActivePage("MoneyTransfer")}>Money Transfer</li>
                        <li onClick={()=> setActivePage("BankAccount")}>Bank Account</li>
                        <li onClick={()=> setActivePage("TransactionHistory")}>Transaction History</li>
                        <li onClick={handleUserLogout}>Logout</li>
                    </ul>
                </div>
            </nav>
            <div className="ComponentDiv2">
            
                 {
                     renderPage()
                 }
             </div>
        </div>

    );
}

export default UserDashbordNav;
