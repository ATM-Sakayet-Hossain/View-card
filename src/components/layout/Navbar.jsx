import React from "react";
import { AiOutlineShoppingCart } from "react-icons/ai";
import { useSelector } from "react-redux";
import { Link } from "react-router";

const Navbar = () => {
  const carts = useSelector((state) => state.carts);
  const cartItemsNo = carts.reduce((total, product) => total + product.quantity,0);



  return (
    <nav className="bg-indigo-900 text-white">
      <div className="flex items-center justify-around max-w-7xl mx-auto">
        <div className="w-15">
          <Link to="/">
            <img className="w-full" src="/logo.png" alt="Logo" />
          </Link>
        </div>
        <div className="flex space-x-4">
          <div>
            <ul className="flex items-center gap-2">
              <li className="text-lg text-white px-2">
                <Link to="/">Home</Link>
              </li>
              <li className="text-lg text-white px-2">
                <Link to="/">Categaries</Link>
              </li>
              <li className="text-lg text-white px-2">
                <Link to="/">Band</Link>
              </li>
              <li className="text-lg text-white px-2">
                <Link to="/">pages</Link>
              </li>
              <li className="text-lg text-white px-2">
                <Link to="/">About</Link>
              </li>
            </ul>
          </div>
          <div className="dropdown dropdown-end">
            <div
              tabIndex={0}
              role="button"
              className="btn btn-ghost btn-circle"
            >
              <div className="indicator">
                <AiOutlineShoppingCart />
                <span className="badge badge-sm indicator-item">
                  {cartItemsNo}
                </span>
              </div>
            </div>
            {/* <div
              tabIndex={0}
              className="card card-compact dropdown-content bg-base-100 z-[1] mt-3 w-52 shadow"
            >
              <div className="card-body">
                <span className="text-lg font-bold">
                  {carts.length ? carts.length : 0} Items
                </span>
                <div className="card-actions">
                  <Link to="/cart">
                    <button className="btn btn-primary btn-block">
                      View cart
                    </button>
                  </Link>
                </div>
              </div>
            </div> */}
          </div>
          {/* <div className="dropdown dropdown-end">
            <div
              tabIndex={0}
              role="button"
              className="btn btn-ghost btn-circle avatar"
            >
              <div className="w-10 rounded-full">
                <img
                  alt="Tailwind CSS Navbar component"
                  src="https://img.daisyui.com/images/stock/photo-1534528741775-53994a69daeb.webp"
                />
              </div>
            </div>
            <ul
              tabIndex={0}
              className="menu menu-sm dropdown-content bg-base-100 rounded-box z-[1] mt-3 w-52 p-2 shadow"
            >
              <li>
                <a className="justify-between">
                  Profile
                  <span className="badge">New</span>
                </a>
              </li>
              <li>
                <a>Settings</a>
              </li>
              <li>
                <a>Logout</a>
              </li>
            </ul>
          </div> */}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
