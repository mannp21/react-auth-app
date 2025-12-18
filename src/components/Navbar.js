import { useNavigate } from "react-router-dom";

function Navbar() {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("user"));

  const logout = () => {
    localStorage.removeItem("user");
    navigate("/");
  };

  const goToProfile = () => {
    navigate("/profile");
  };

  return (
    <nav className="navbar navbar-dark bg-dark px-3">
      <span className="navbar-brand">React Auth</span>

      <div>
        {!user ? (
          <>
            <button className="btn btn-outline-light me-2" onClick={() => navigate("/")}>
              Login
            </button>
            <button className="btn btn-outline-light" onClick={() => navigate("/register")}>
              Register
            </button>
          </>
        ) : (
          <>
            <button className="btn btn-outline-light me-2" onClick={goToProfile}>
              Profile
            </button>
            <button className="btn btn-danger" onClick={logout}>
              Logout
            </button>
          </>
        )}
      </div>
    </nav>
  );
}

export default Navbar;
