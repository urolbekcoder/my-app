import { Link } from "react-router-dom";
import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";
import './Navbar.css';

function Navbar() {
  const { user, logout } = useContext(AuthContext);

  return (
    <nav className="navbar main navbar-dark navbar-expand-lg">
      <div className="container">
        <Link className="navbar-brand" to="/">
          MyApp
        </Link>

        <div>
          <Link to="/" className="btn btn-light me-2">
            Home
          </Link>

          {user && (
            <Link to="/profile" className="btn btn-info me-2">
              Profile
            </Link>
          )}

          {user ? (
            <button className="btn btn-danger" onClick={logout}>
              Logout
            </button>
          ) : (
            <Link to="/login" className="btn btn-success">
              Login
            </Link>
          )}
        </div>
      </div>
    </nav>
  );
}

export default Navbar;