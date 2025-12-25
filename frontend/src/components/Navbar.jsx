import { NavLink } from "react-router-dom";
import "../css/Navbar.css";
const Navbar = () => {
  return (
    <header className="nav">
      <NavLink className="logo" to="/">
        CodeVeda
      </NavLink>
      <nav className="links">
        <NavLink to="/" className=" link">
          Form
        </NavLink>
        <NavLink to="/information" className="link">
          Info List
        </NavLink>
      </nav>
    </header>
  );
};
export default Navbar;
