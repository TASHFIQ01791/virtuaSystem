import { Menu, X } from "lucide-react";
import logo from "../assets/logo.png";
import { navItems } from "../constants";
import { useState } from "react";

export const Navbar = () => {
  // handle button
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 backdrop-blur-lg py-4  border-b border-neutral-700/80">
      <div className="px-4 mx-auto">
        <div className="flex justify-between items-center">
          {/* 1. logo and logo text */}
          <div className="flex  justify-between items-center gap-2 cursor-pointer">
            <img className="h-10 w-10" src={logo} alt="logo" />
            <span className="text-white text-xl font-medium">vRs</span>
          </div>

          {/* 2. Center: nav items  */}
          <ul className="hidden lg:flex space-x-12">
            {navItems.map((item, index) => (
              <li key={index}>
                <a className="text-white" href={item.href}>
                  {item.label}
                </a>
              </li>
            ))}
          </ul>

          {/* 3.  Right: button section (large devices) */}
          <div className="hidden lg:flex justify-center space-x-12 items-center">
            <a
              className="text-white text-sm font-medium py-2 px-3 border rounded-md cursor-pointer hover:scale-105"
              href="#"
            >
              Sign In
            </a>
            <a
              className="bg-gradient-to-r from-orange-500 to bg-orange-700 px-4 py-2 rounded-lg text-white hover:scale-105"
              href="#"
            >
              Create an account
            </a>
          </div>

          <div id="navbar" className="lg:hidden md:flex flex-col justify-end">
            {/* sm-1  */}
            <button onClick={() => setIsOpen(!isOpen)}>
              {isOpen ? (
                <X className="text-white" />
              ) : (
                <Menu className="text-white" />
              )}
            </button>
          </div>
        </div>
        {/*  small devices */}

        {/* sm-2 nav items  */}
        {isOpen && (
          <div className="fixed left-0 bg-neutral-900 w-full mt-2 p-12 flex flex-col justify-center items-center  lg:hidden">
            <ul className="space-y-4 mb-4">
              {navItems.map((item, index) => (
                <li key={index}>
                  <a className="text-white text-lg" href={item.href}>
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
            {/* sm-3 button  */}
            <div className="flex flex-col space-y-3">
              <a
                className="text-white text-center py-3 px-4 border rounded-md cursor-pointer hover:scale-105"
                href="#"
              >
                Sign In
              </a>
              <a
                className="bg-gradient-to-r from-orange-500 to bg-orange-700 px-5 py-2 rounded-lg text-neutral-200 text-lg hover:scale-105"
                href="#"
              >
                Create an account
              </a>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};
