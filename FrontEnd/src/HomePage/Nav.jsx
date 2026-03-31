import { Link } from "react-router-dom";
import "./Nav.css";
import { Contact, MoveUpRight  } from "lucide-react";
import { useState } from "react";

function Nav() {
  const [showLogin, setShowLogin] = useState(false);

  return (
    <div className="outerDiv-1">
      <nav className="navbar-1">
        <div className="logoAndProName">
          <div className="logo">
            <img src="src/assets/Untitled.png" alt="logo" />
          </div>
          <div className="ProjectName">Online Banking System</div>
        </div>

        <div className="functiondiv-1">
          <ul className="nav-links">
            <li><a href="#about"><MoveUpRight size={18}/>About Us</a></li>

            <li>
              <a href="#contact">
                <Contact size={18} /> Contact Us
              </a>
            </li>

            {/* LOGIN DROPDOWN */}
            <li
              className="login-dropdown"
              onClick={() => setShowLogin(!showLogin)}
            >
              <span className="btnLogin">Login ▾</span>

              {showLogin && (
                <ul className="login-menu">
                  <li>
                    <Link to="/Addminlogin">Register Admin</Link>
                  </li>
                  <li>
                    <Link to="/Managerlogin">Manager Login</Link>
                  </li>
                  <li>
                    <Link to="/Userlogin">User Login</Link>
                  </li>
                </ul>
              )}
            </li>

          </ul>
        </div>
      </nav>
    </div>
  );
}

export default Nav;
