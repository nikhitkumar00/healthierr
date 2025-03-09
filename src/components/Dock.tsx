import { History, Home, Plus } from "lucide-react";
import { NavLink } from "react-router";

/**
 * Navigation dock component that provides quick access to main app features
 * Displays at the bottom of the screen with icon-based navigation
 */
const Dock: React.FC = () => {
  return (
    <nav className="dock dock-xs" role="navigation" aria-label="Main navigation">
      <div className="tooltip" data-tip="Log">
        <NavLink to="/log" className={({ isActive }) => (isActive ? "*:text-accent" : "")} aria-label="View weight log">
          <History aria-hidden="true" />
        </NavLink>
      </div>
      <div className="tooltip" data-tip="Home">
        <NavLink to="/" className={({ isActive }) => (isActive ? "*:text-accent" : "")} aria-label="Go to home">
          <Home aria-hidden="true" />
        </NavLink>
      </div>
      <div className="tooltip" data-tip="Add">
        <NavLink to="/add" className={({ isActive }) => (isActive ? "*:text-accent" : "")} aria-label="Add new weight">
          <Plus aria-hidden="true" />
        </NavLink>
      </div>
    </nav>
  );
};

export default Dock;
