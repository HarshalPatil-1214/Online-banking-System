import HomeDiv from "../HomePage/HomeDiv";
import WelcomeCom from "../HomePage/WelcomeCom";
import Experience from "../HomePage/Experience";
import HomeFouter from "../HomePage/HomeFouter";
import "./UserDashbord.css";
import UserDashbordNav from "./UserDashbordNav/UserDashbordNav";

function UserDashbord() {
    return (
        <div className="UserDashMain">
            <UserDashbordNav/>
        </div>

    );
}

export default UserDashbord;