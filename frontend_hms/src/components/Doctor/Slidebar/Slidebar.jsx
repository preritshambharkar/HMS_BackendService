import React from 'react';
import { IconHeartbeat } from '@tabler/icons-react';
import { Text } from '@mantine/core';
import { IconLayoutDashboard, IconStethoscope, IconUsers, IconCalendarWeek, IconVaccine   } from '@tabler/icons-react';
import { NavLink } from 'react-router-dom';
import { useSelector } from 'react-redux';

const Slidebar = () => {
  const links = [ 
    {name: "Dashboard", url: "/dashboard", icons:  <IconLayoutDashboard stroke={2} />},
    {name: "Patient", url: "/patients", icons:  <IconUsers stroke={2} />},
    {name: "Doctor", url: "/doctor", icons:  <IconStethoscope stroke={2} />},
    {name: "Appointment", url: "/appointment", icons: <IconCalendarWeek stroke={2} />},
    {name: "Pharmacy", url: "/pharmacy", icons: <IconVaccine stroke={2} />}
   ]
  const user = useSelector((state) => state.user);

  return (
    <div className='w-55 h-screen bg-gray-800 text-white px-6 pt-5 py-7 overflow-auto no-scrollbar' style={{scrollbarWidth: 'none'}}>
      <div className='flex gap-2 fixed z-50 items-center bg-gray-800'>
        <IconHeartbeat stroke={2} size={60}/>
        <p className='text-3xl font-bold ml-1'>Pulse</p>
      </div>
      <div className='flex flex-col items-center gap-4 rounded-xl py-4 overscroll-'>
        <span className='items-center text-2xl font-bold pt-20 pl-4'>Hospital Management System</span>
        <span className="rounded-xl text-xl font-semibold hover:border-transparent hover:text-white">{user?.username}</span>
        <span className="rounded-xl font-semibold text-xs hover:border-transparent underline bg-fuchsia-800 px-3 py-1 hover:text-white">{user.roles}</span>
        <div className='flex flex-col gap-2 mt-4'>
          {links.map((link, index) => {
            return <NavLink to={link.url} key={index} className={({ isActive }) => isActive ? "flex items-center gap-2 px-4 py-2 rounded-xl bg-fuchsia-800 text-white" : "flex items-center gap-2 px-4 py-2 rounded-xl hover:bg-purple-900 hover:text-white"}>
              {link.icons}
              <Text>{link.name}</Text>
            </NavLink>
          })}
        </div>
      </div>
     
    </div>
  );
}

export default Slidebar;