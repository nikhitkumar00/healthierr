import { History, Home, Plus } from "lucide-react";
import { NavLink } from "react-router";

const Dock = () => {
  return (
    <div className="dock dock-xs">
      <NavLink to="/log" className={({ isActive }) => (isActive ? "dock-active" : "")}>
        <History />
        <span className="dock-label">Log</span>
      </NavLink>
      <NavLink to="/" className={({ isActive }) => (isActive ? "dock-active" : "")}>
        <Home />
        <span className="dock-label">Home</span>
      </NavLink>
      <NavLink to="/add" className={({ isActive }) => (isActive ? "dock-active" : "")}>
        <Plus />
        <span className="dock-label">Add</span>
      </NavLink>
    </div>
  );
};
export default Dock;
