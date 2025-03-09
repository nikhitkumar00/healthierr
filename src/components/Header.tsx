import UserInfo from "./UserInfo";

/**
 * Header component that displays the app title and user information
 * Provides navigation to user profile through the UserInfo component
 */
const Header: React.FC = () => {
  return (
    <header className="navbar fixed bg-base-100" role="banner">
      <div className="flex-1">
        <h1 className="text-lg font-semibold">Healthierr</h1>
      </div>
      <UserInfo />
    </header>
  );
};

export default Header;
