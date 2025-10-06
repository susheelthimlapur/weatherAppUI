const Header = () => {
  return (
    <div>
      <div className="navbar bg-base-100 shadow-sm">
        <div className="flex-1">
          <a className="btn btn-ghost text-xl">Weather</a>
        </div>
        <div className="flex-none">
          <button className="btn btn-square btn-ghost"></button>
        </div>
      </div>
    </div>
  );
};

export default Header;
