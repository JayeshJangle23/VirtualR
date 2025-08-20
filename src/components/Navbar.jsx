import { Menu, X } from "lucide-react";
import { useState } from "react";
import logo from "../assets/logo.png";



export const Navbar = () => {
  const [mobileDrawerOpen, setMobileDrawerOpen] = useState(false);
  const toogleNavBar = () => {
    setMobileDrawerOpen(!mobileDrawerOpen);
  };
  return (
    <nav className="sticky top-0 z-50 py-3 backdrop-blur-lg border-b border-neutral-700/80 ">
      <div className="container px-4 mx-auto relative text-sm">
        <div className="flex justify-between items-center">
          <div className="flex items-center flex-shrink-0">
            <img className="h-10 w-10 mr-1" src={logo} alt="" />
            <span className="text-xl tracking-tight">VirtualR</span>
          </div>
          <ul className="hidden lg:flex ml-14 space-x-12">
            <li>Features</li>
            <li>Workflow</li>
            <li>Pricing</li>
            <li>Testimonials</li>
          </ul>
          <div className="hidden lg:flex justify-center space-x-12 items-center">
            <a className="py-2 px-3 border rounded-md" href="#">
              Sign In
            </a>
            <a
              className="bg-gradient-to-r from-orange-500 to-orange-800 py-2 px-3 rounded-md"
              href="#"
            >
              Create an account
            </a>
          </div>
          <div className="lg:hidden md:flex flex-col justify-end">
            <button onClick={toogleNavBar}>
              {mobileDrawerOpen ? <X /> : <Menu />}
            </button>
          </div>
        </div>
        {mobileDrawerOpen && (
          <div className="fixed right-0 z-20 bg-neutral-900 w-full p-12 flex flex-col justify-center items-center lg:hidden">
            <ul>
              <li className="py-4">Features</li>
              <li className="py-4">Workflow</li>
              <li className="py-4">Pricing</li>
              <li className="py-4">Testimonials</li>
            </ul>
            <div className="flex space-x-6">
              <a href="#" className="py-2 px-3 border rounded-md">
                Sign In
              </a>
              <a
                href="#"
                className="bg-gradient-to-r from-orange-500 to-orange-800 py-2 px-3 rounded-md"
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
