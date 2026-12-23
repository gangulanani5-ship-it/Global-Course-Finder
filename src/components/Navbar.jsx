
import { Link } from "react-router-dom";

function Navbar() {
    return (
        <nav className="navbar">
            <Link to="/" className="nav-logo">
                Global Course Finder
            </Link>

            <div className="nav-links">
                <Link to="/">Home</Link>
                <Link to="/explore">Explore Courses</Link>
                <Link to="/shortlist">Shortlist</Link>
            </div>
        </nav>
    );
}

export default Navbar;
