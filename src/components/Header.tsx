import UserInfo from "./UserInfo";

const Header = () => {
  return (
    <div className="navbar">
      <div className="flex-1">
        <h1 className="text-xl btn btn-ghost">Healthierr</h1>
      </div>
      <UserInfo />
    </div>
  );
};

export default Header;
