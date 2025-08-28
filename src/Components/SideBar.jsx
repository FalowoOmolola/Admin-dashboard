import { Link } from 'react-router-dom'
import React from 'react';
import { RxDashboard } from 'react-icons/rx'
import { FaHandHoldingMedical, FaHospitalUser, FaUserDoctor } from 'react-icons/fa6'
import { MdOutlineEditCalendar } from 'react-icons/md'
import { PiUsersThree } from 'react-icons/pi'

export default function SideBar() {
  const navItem = [
    { name: "Dashboard", to: '/dashboard', icon: <RxDashboard /> },
    { name: "Doctors", to: '/doctors', icon: <FaUserDoctor /> },
    { name: "Staffs", to: '/staffs', icon: <PiUsersThree /> },
    { name: "Patients", to: '/patients', icon: <FaHospitalUser /> },
    { name: "Appointments", to: '/appointments', icon: <MdOutlineEditCalendar /> },
  ]

  return (
    <div className="min-h-screen sm:w-[80px] md:w-[20%] lg:w-[13%] bg-blue-700 shadow-md lg:px-6 py-4 sm:p-2 flex flex-col gap-6 text-white">
      {/* Logo */}
      <h2 className="text-sm sm:text-base md:text-xl font-bold flex items-center gap-2">
        <FaHandHoldingMedical className="text-xl" />
        <span className="hidden md:inline">Hopkins</span>
      </h2>

      {/* Navigation */}
      <nav className="flex flex-col gap-2">
        {navItem.map((item, index) => (
          <Link
            key={index}
            to={item.to}
            className="flex items-center gap-2 py-2 px-2 rounded-lg hover:bg-blue-100 focus:bg-white focus:text-blue-700 hover:text-blue-700 transition duration-200"
          >
            {/* Always show icon */}
            <span className="text-lg">{item.icon}</span>
            {/* Hide text on small screens, show from md and up */}
            <span className="hidden md:inline text-sm lg:text-base">
              {item.name}
            </span>
          </Link>
        ))}
      </nav>
    </div>
  )
}
