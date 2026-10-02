import { History, Home, Plus } from "lucide-react";
import { NavLink } from "react-router";

const ITEMS = [
  { to: "/log", tip: "Log", label: "View weight log", Icon: History },
  { to: "/", tip: "Home", label: "Go to home", Icon: Home },
  { to: "/add", tip: "Add", label: "Add new weight", Icon: Plus },
];

/**
 * Navigation dock component that provides quick access to main app features
 * Displays at the bottom of the screen with icon-based navigation
 */
const Dock: React.FC = () => {
  return (
    <nav className="dock dock-xs" role="navigation" aria-label="Main navigation">
      {ITEMS.map(({ to, tip, label, Icon }) => (
        <div key={to} className="tooltip" data-tip={tip}>
          <NavLink to={to} className={({ isActive }) => (isActive ? "*:text-accent" : "")} aria-label={label}>
            <Icon aria-hidden="true" />
          </NavLink>
        </div>
      ))}
    </nav>
  );
};

export default Dock;
