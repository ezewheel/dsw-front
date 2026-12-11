import { useEffect, useRef, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { FaUserCircle } from "react-icons/fa";
import { useAuth } from "../../context/auth-context";
import { useAuthModals } from "../authModals/auth-modals-context";
import SearchBar from "../searchBar/SearchBar";
import "./NavBar.css";

function NavBar() {
  const { user, loading, logout } = useAuth();
  const { openLogin, openRegister } = useAuthModals();
  const location = useLocation();
  const [showDropdown, setShowDropdown] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!showDropdown) return;

    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setShowDropdown(false);
      }
    };

    document.addEventListener("click", handleClickOutside);
    return () => document.removeEventListener("click", handleClickOutside);
  }, [showDropdown]);

  const handleLogout = () => {
    setShowDropdown(false);
    logout();
  };

  const solid = location.pathname !== "/";

  return (
    <nav
      className={`app-navbar${solid ? " app-navbar-solid" : ""}`}
    >
      <div className="app-navbar-inner">
        <Link to="/" className="app-navbar-brand">
          <img src="/images/logo-white.webp" alt="BeatGround" />
        </Link>

        <div className="app-navbar-center">
          <SearchBar />
        </div>

        <div className="app-navbar-links">
          {loading ? null : user ? (
            <div className="app-navbar-user" ref={dropdownRef}>
              <button
                type="button"
                className="app-navbar-link app-navbar-btn app-navbar-user-btn"
                aria-haspopup="menu"
                aria-expanded={showDropdown}
                onClick={() => setShowDropdown((prev) => !prev)}
              >
                <FaUserCircle className="app-navbar-user-icon" />
              </button>

              {showDropdown && (
                <div className="app-navbar-dropdown" role="menu">
                  <Link
                    to="/profile"
                    className="app-navbar-dropdown-item"
                    role="menuitem"
                    onClick={() => setShowDropdown(false)}
                  >
                    Mi perfil
                  </Link>
                  {user.role === "moderator" && (
                    <Link
                      to="/moderation"
                      className="app-navbar-dropdown-item"
                      role="menuitem"
                      onClick={() => setShowDropdown(false)}
                    >
                      Moderación
                    </Link>
                  )}
                  <button
                    type="button"
                    className="app-navbar-dropdown-item"
                    role="menuitem"
                    onClick={handleLogout}
                  >
                    Cerrar sesión
                  </button>
                </div>
              )}
            </div>
          ) : (
            <>
              <button
                type="button"
                className="app-navbar-link app-navbar-btn"
                onClick={openRegister}
              >
                Registrarse
              </button>
              <button
                type="button"
                className="app-navbar-link app-navbar-btn"
                onClick={openLogin}
              >
                Iniciar sesión
              </button>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}

export default NavBar;
