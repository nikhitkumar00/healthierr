import { History, Home, Plus, User2 } from "lucide-react";
import { NavLink } from "react-router";

const Dock = () => {
  return (
    <div className="dock">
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
      <NavLink to="/social" className={({ isActive }) => (isActive ? "dock-active" : "")}>
        <User2 />
        <span className="dock-label">Social</span>
      </NavLink>
    </div>
  );
};
export default Dock;
