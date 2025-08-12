// src/components/Navbar/Navbar.jsx
import React, { useState, useEffect, useRef } from 'react';
import avatar from '../../assets/avatar.jpg';
import Icon from '../../assets/icons/Icon';

const Navbar = () => {
  const [Dropdown, setDropdown] = useState(false);
  const dropdownRef = useRef(null);

  // untuk klik diluar dropdown maka dropdown set ke false
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setDropdown(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  return (
    <header className="flex justify-end items-center h-[4.75rem] px-6 py-4 border-b border-[#E4E7EC] bg-white self-stretch">
      <div className="relative" ref={dropdownRef}>
        <div className="flex items-center gap-3 cursor-pointer"
          onClick={() => setDropdown(!Dropdown)}
        >
          <img src={avatar} alt="User Avatar" className="w-11 h-11 rounded-full object-cover"/>
          <span className="text-[#344054] text-sm font-medium leading-5">
            John Doe
          </span>
          <Icon
            name="arrowDown"
            className={`transition-transform duration-300 ${Dropdown ? 'rotate-180' : ''}`}
            width="18"
            height="18"
          />
        </div>

        {Dropdown && (
          <div className="absolute top-[calc(100%+0.5rem)] right-0 w-[12.5rem] bg-white border border-[#E4E7EC] rounded-lg shadow-md p-2 z-10">
            <button className="w-full text-left text-sm text-[#344054] px-3 py-2 rounded-md hover:bg-[#f9fafb]">
              Logout
            </button>
          </div>)
        }
      </div>
    </header>
  );
};

export default Navbar;


// useState untuk melacak status dropdown (terbuka/tertutup)
// useRef untuk mendapatkan referensi ke elemen dropdown di DOM.

// useEffect untuk menambahkan fungsionalitas "klik di luar" (click outside), 
// yang akan menutup dropdown jika pengguna mengklik area di luar menu.