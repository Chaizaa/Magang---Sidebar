import React, { useState } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import Icon from '../../assets/icons/Icon';
import dpsLogo from '../../assets/dps_logo.png';

const navItems = [
  { name: 'Home', path: '/', icon: 'home' },
  {
    name: 'Revenue', icon: 'revenue', subItems: [
      { name: 'Segmen', path: '/revenue/segmen' },
      { name: 'Regional', path: '/revenue/regional' }
    ]
  },
  {
    name: 'Sales', icon: 'sales', subItems: [
      { name: 'Segmen', path: '/sales/segmen' },
      { name: 'Regional', path: '/sales/regional' }
    ]
  },
  { name: 'Collection', path: '/collection', icon: 'collection' },
  { name: 'Sales Funnel', path: '/sales-funnel', icon: 'salesFunnel' },
  {
    name: 'Productivity', icon: 'productivity', subItems: [
      { name: 'Profiling CC', path: '/productivity/profiling-cc' }
    ]
  },
  {
    name: 'Revenue Assurance', icon: 'revenueAssurance', subItems: [
      { name: 'AO OGP', path: '/revenue-assurance/ao-ogp' },
      { name: 'SODOMORO', path: '/revenue-assurance/sodomoro' }
    ]
  },
  {
    name: 'Search', icon: 'search', subItems: [
      { name: 'Nipnas/BA/NCLI', path: '/search/nipnas' },
      { name: 'SID', path: '/search/sid' }
    ]
  },
  { name: 'Indibiz Sales', path: '/indibiz-sales', icon: 'indibizSales' },
  { name: 'PKS DPS', path: '/pks-dps', icon: 'pksDps' },
  { name: 'Thematic Solution', path: '/thematic-solution', icon: 'thematicSolution' }
];

const Sidebar = () => {
  const [openMenu, setOpenMenu] = useState(''); //menyimpan status menu
  //menyimpan status sidebar terbuka/tertutup
  const [isSidebarHovered, setIsSidebarHovered] = useState(false); 
  //halaman yang aktif
  const location = useLocation();

  const handleMenuClick = (name) => {
    setOpenMenu(prev => prev === name ? '' : name);
  };

  const isExpanded = isSidebarHovered;

  return (
    //Mengatur sidebar terbuka dan tertutup
    <aside
      onMouseEnter={() => setIsSidebarHovered(true)}
      onMouseLeave={() => setIsSidebarHovered(false)}
      className={`
        h-screen bg-[#101828] border-r border-[#1D2939]
        transition-all duration-300 overflow-y-auto font-inter flex flex-col
        text-[#D0D5DD] ${isExpanded ? 'w-[18.125rem]' : 'w-[4.875rem]'}
      `}
    >

{/* Header & Logo */}
      <NavLink to="/"
        className={`flex items-center pt-8 pb-4 w-full box-border shrink-0 transition-all duration-300
          ${isExpanded ? 'gap-2 px-5' : 'justify-center px-4'}
        `}
      >
        <div className="relative w-8 h-8 shrink-0">
          <Icon
            name="dpsLogoBg"
            className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2"
          />
          <img
            src={dpsLogo}
            alt="DPS Hub Logo"
            className="absolute w-5 h-5 top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2"
          />
        </div>
        <span className={`
          text-white font-bold text-xl leading-6 whitespace-nowrap overflow-hidden transition-opacity duration-200
          ${isExpanded ? 'opacity-100' : 'opacity-0 w-0 pointer-events-none'}
        `}>
          DPS Hub
        </span>
      </NavLink>

{/* Menu Text */}
      <div className={`flex items-center gap-3 mb-5 transition-all duration-300 ${isSidebarHovered ? 'px-5' : 'justify-center px-4'}`}>
        <span
          className={`
            uppercase text-xs font-normal text-[#98A2B3] whitespace-nowrap overflow-hidden transition-all duration-300
            ${isSidebarHovered ? 'opacity-100' : 'opacity-0 w-0 pointer-events-none'}
          `}
        >
          MENU
        </span>
      </div>

      
{/* Navigation */}
      <nav className="flex flex-col gap-1 w-full px-4">
        {navItems.map((item) => {
          const isActive = location.pathname.startsWith(
            '/' + item.name.toLowerCase().replace(/\s+/g, '-') + '/'
          );

          return (
            <div key={item.name} className="mb-3">
{/* Parent Item with Submenu */}
              {item.subItems ? (
                <>
                  <div
                    onClick={() => handleMenuClick(item.name)}
                    className={`
                      flex items-center py-2 rounded-md text-sm cursor-pointer transition
                      hover:bg-[rgba(9,96,241,0.12)] hover:text-white
                      ${isExpanded ? 'gap-3 px-3' : 'justify-center'}
                      ${isActive ? 'bg-[rgba(9,96,241,0.12)] text-white' : ''}
                    `}
                  >
                    <Icon name={item.icon} className="w-6 h-6 shrink-0" />
                    <span className={`
                      whitespace-nowrap overflow-hidden transition-all duration-200
                      ${isExpanded ? 'opacity-100' : 'opacity-0 w-0 pointer-events-none'}
                    `}>
                      {item.name}
                    </span>
                    <Icon
                      name={openMenu === item.name ? 'arrowUp' : 'arrowDown'}
                      width="20"
                      height="20"
                      className={`
                        transition-transform duration-300
                        ${openMenu === item.name ? 'rotate-360' : ''}
                        ${isExpanded ? 'opacity-100 ml-auto' : 'opacity-0 w-0 pointer-events-none'}
                      `}
                    />
                  </div>

{/* ---Sub Items--- */}
                  <div className={`
                    flex flex-col gap-2 pl-8 overflow-hidden transition-all duration-300
                    ${openMenu === item.name && isExpanded ? 'max-h-52 opacity-100 mt-2' : 'max-h-0 opacity-0'}
                  `}>
                    {item.subItems.map((sub) => (
                      <NavLink
                        key={sub.name}
                        to={sub.path}
                        className={({ isActive }) => `
                          text-sm font-medium text-[#D0D5DD] rounded-md py-2 pl-4 pr-2 w-full
                          whitespace-nowrap hover:bg-[rgba(9,96,241,0.12)] hover:text-white transition
                          ${isActive ? 'bg-[rgba(9,96,241,0.12)] text-white' : ''}
                        `}
                      >
                        {sub.name}
                      </NavLink>
                    ))}
                  </div>
                </>
              ) : (
// -----Single menu item-----
                <NavLink
                  to={item.path}
                  className={({ isActive }) => `
                    flex items-center py-2 rounded-md text-sm transition
                    hover:bg-[rgba(9,96,241,0.12)] hover:text-white
                    ${isExpanded ? 'gap-3 px-3' : 'justify-center'}
                    ${isActive ? 'bg-[rgba(9,96,241,0.12)] text-white' : ''}
                  `}
                >
                  <Icon name={item.icon} className="w-6 h-6 shrink-0" />
                  <span className={`
                    whitespace-nowrap overflow-hidden transition-all duration-200
                    ${isExpanded ? 'opacity-100' : 'opacity-0 w-0 pointer-events-none'}
                  `}>
                    {item.name}
                  </span>
                </NavLink>
              )}
            </div>
          );
        })}
      </nav>
    </aside>
  );
};

export default Sidebar;
