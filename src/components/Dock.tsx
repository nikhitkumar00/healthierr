import { History, Home, Plus } from "lucide-react";
import { NavLink } from "react-router";

const Dock = () => {
  return (
    <div className="dock dock-xs">
      <div className="tooltip" data-tip="Log">
        <NavLink to="/log" className={({ isActive }) => (isActive ? "*:text-accent" : "")}>
          <History />
        </NavLink>
      </div>
      <div className="tooltip" data-tip="Home">
        <NavLink to="/" className={({ isActive }) => (isActive ? "*:text-accent" : "")}>
          <Home />
        </NavLink>
      </div>
      <div className="tooltip" data-tip="Add">
        <NavLink to="/add" className={({ isActive }) => (isActive ? "*:text-accent" : "")}>
          <Plus />
        </NavLink>
      </div>
    </div>
  );
};
export default Dock;
