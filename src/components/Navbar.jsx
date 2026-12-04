import { Link } from "react-router-dom";
import "./css/Navbar.css";

function Navbar() {
    return (
        <nav className="navbar">

            <h2>Book Explorer</h2>

            <div className="nav-links">
                <Link to="/">Home</Link>
                <Link to="/books">Books</Link>
            </div>

        </nav>
    );
}

export default Navbar;