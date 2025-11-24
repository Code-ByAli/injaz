import React from 'react';
import { Rocket, Sun, Moon, Menu } from 'lucide-react';

interface NavbarProps {
  theme: 'silk' | 'business';
  toggleTheme: () => void;
}

const Navbar: React.FC<NavbarProps> = ({ theme, toggleTheme }) => {
  return (
    <div className="navbar bg-base-100/80 backdrop-blur-md sticky top-0 z-50 border-b border-base-200/50">
      <div className="navbar-start">
        <div className="dropdown">
          <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
            <Menu className="h-5 w-5" />
          </div>
          <ul tabIndex={0} className="menu menu-sm dropdown-content mt-3 z-[1] p-2 shadow bg-base-100 rounded-box w-52">
            <li><a href="#">الرئيسية</a></li>
            <li><a href="#services">خدماتنا</a></li>
            <li><a href="#process">منهجية العمل</a></li>
            <li><a href="#validator">حلل فكرتك</a></li>
          </ul>
        </div>
        <a className="btn btn-ghost text-2xl font-bold gap-3 hover:bg-transparent">
          <div className="w-9 h-9 bg-secondary rounded-lg flex items-center justify-center text-secondary-content shadow-sm">
            <Rocket className="w-5 h-5" />
          </div>
          <span className="text-base-content">
            إنجاز
          </span>
        </a>
      </div>
      
      <div className="navbar-center hidden lg:flex">
        <ul className="menu menu-horizontal px-1 font-medium text-base text-base-content/80">
          <li><a href="#" className="hover:text-primary hover:bg-transparent">الرئيسية</a></li>
          <li><a href="#services" className="hover:text-primary hover:bg-transparent">خدماتنا</a></li>
          <li><a href="#process" className="hover:text-primary hover:bg-transparent">منهجية العمل</a></li>
          <li><a href="#validator" className="hover:text-primary hover:bg-transparent">حلل فكرتك</a></li>
        </ul>
      </div>
      
      <div className="navbar-end gap-2">
        <label className="swap swap-rotate btn btn-ghost btn-circle text-base-content/70">
          <input type="checkbox" onChange={toggleTheme} checked={theme === 'business'} />
          
          {/* sun icon */}
          <Sun className="swap-off fill-current w-5 h-5" />
          
          {/* moon icon */}
          <Moon className="swap-on fill-current w-5 h-5" />
        </label>
        
        <a href="#validator" className="btn btn-primary rounded-lg px-6 font-semibold">
          ابدأ مشروعك
        </a>
      </div>
    </div>
  );
};

export default Navbar;