
import { useState } from "react";
import "./AddminDashbordNav.css";
import { Link, useNavigate } from "react-router-dom";
import RegisterBankManager from "../RegisterBankManager/RegisterBankManager";
import AddBank from "../AddBank/AddBank";
import AllBanks from "../ViewBanks/AllBanks";
import AllManager from "../AllManager/AllManager";
import AllBankAccounts from "../AllBankAccounts/AllBankAccounts";
import AllBankTransaction from "../AllBankTransactions/AllBankTransaction";
import Homepage from "../../HomePage/Homepage";
import AddminDashbord from "../AddminDashbord";
import { LogIn } from "lucide-react";

function AddminDashbordNav() {

    const[activePage,setActivePage]=useState("Homepage");

    const navigate=useNavigate();

    const renderPage=()=>{
        // if(activePage === "Homepage") return <Homepage/> 
        if(activePage === "RegisterBankManager")return <RegisterBankManager setActivePage={setActivePage} />;
        if(activePage === "RegisterBankManager")return <RegisterBankManager/>;
        if(activePage === "AddBank") return <AddBank/>;
        if(activePage === "AllBanks") return <AllBanks/>;
        if(activePage === "AllManager") return <AllManager/>;
        if(activePage === "AllBankAccounts") return <AllBankAccounts/>;
        if(activePage === "AllBankTransation") return <AllBankTransaction/>;
    }

        const handleAddminLogout=()=>{

        localStorage.clear();
        
         navigate("/AddminLogout");
        }

    return (
        <div className="outerDiv0" >
            <nav className="navbar0">
                <div className="logoAndProName">
                    <div className="logo"><img src="src/assets/Untitled.png" alt="logo" />
                    </div>
                    <div className="ProjectName">Online Banking System</div>
                </div>

                <div className="functiondiv0">
                    <ul className="nav-links">
                        {/* <li><Link to="/RegisterBankManager" > Register Bank Manager</Link></li> */}
                        <li onClick={()=>setActivePage("RegisterBankManager")}> Register Bank Manager</li>

                        <li onClick={()=> setActivePage("AddBank")}>Add Bank</li>
                        <li onClick={()=> setActivePage("AllBanks")}>View Banks</li>
                        <li onClick={()=> setActivePage("AllManager")}>All Managers</li>
                        <li onClick={()=> setActivePage("AllBankAccounts")}>All Bank Accounts</li>
                        <li onClick={()=> setActivePage("AllBankTransation")}>All Bank Transactions</li>
                        <li onClick={handleAddminLogout}>Logout  <LogIn size={20}/></li>
                    </ul>
                </div>
            </nav>
            <div className="ComponentDiv0">
            
                {
                    renderPage()
                }
            </div>
        </div>

    );
}

export default AddminDashbordNav;