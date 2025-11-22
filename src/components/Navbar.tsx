import { NavLink } from "react-router-dom";

const Navbar = () => {
  const navMenuList = ["home", "about", "cart"];

  return (
    <nav className="flex gap-x-10 justify-center items-center py-5 uppercase top-0 sticky bg-lime-600/50 w-full backdrop-blur-xs z-50 shadow-md ">
      {navMenuList.length > 0 &&
        navMenuList.map((item, index) => (
          <NavLink
            className={({ isActive }) =>
              `p-3 hover:underline decoration-2 underline-offset-8 decoration-zinc-600
              ${
                isActive
                  ? "text-blue-500 font-bold ring-1 ring-offset-blue-300 ring-offset-4 ring-green-500 rounded-lg "
                  : " "
              }`
            }
            key={index}
            to={`/${item}`}
          >
            {item}
          </NavLink>
        ))}
    </nav>
  );
};

export default Navbar;
