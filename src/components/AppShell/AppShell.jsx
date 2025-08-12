// src/components/AppShell/AppShell.jsx
import React from 'react';
import { Outlet } from 'react-router-dom';
import Sidebar from '../Sidebar/Sidebar';
import Navbar from '../Navbar/Navbar';

const AppShell = () => {
  return (
    <div className="flex h-screen w-full bg-[#F9FAFB]">
      <Sidebar />
      <main className="flex flex-col flex-grow h-screen overflow-y-auto">
        <Navbar />
        <div className="flex-grow p-6">
          <Outlet />
        </div>
      </main>
    </div>
  );
};

export default AppShell;
