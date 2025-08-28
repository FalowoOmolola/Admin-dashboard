import React from 'react';
import StatsCard from "../Components/StatsCard";
import { FaUserDoctor } from 'react-icons/fa6';
import { MdGridView } from 'react-icons/md';
import { AiOutlineUser } from 'react-icons/ai';
import { CiCalendar, CiMoneyCheck1 } from 'react-icons/ci';
import PatientPieChart from '../Components/PatientPieChart';
import PatientBarChart from '../Components/PatientBarChart';
import Doctors from '../Components/Doctors';
import Patients from '../Components/Patients';

export default function DashBoard() {
  return (
    <div className="dashboardContainer p-1">
      {/* Header */}
      <div className="mb-6">
        <h2 className="text-xl md:text-2xl font-semibold flex items-center gap-2">
          <MdGridView /> Dashboard Overview
        </h2>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 lg:w-full sm:w-[50%] md:w-[80%]">
        <StatsCard
          title="Total Patients"
          total={2000}
          icon={<AiOutlineUser className="w-4 h-4 sm:w-5 sm:h-5 md:w-6 md:h-6" />}
        />
        <StatsCard
          title="Total Doctors"
          total={150}
          icon={<FaUserDoctor className="w-4 h-4 sm:w-5 sm:h-5 md:w-6 md:h-6" />}
        />
        <StatsCard
          title="Appointments"
          total={320}
          icon={<CiCalendar className="w-4 h-4 sm:w-5 sm:h-5 md:w-6 md:h-6" />}
        />
        <StatsCard
          title="Earnings"
          total="$12,000"
          icon={<CiMoneyCheck1 className="w-4 h-4 sm:w-5 sm:h-5 md:w-6 md:h-6" />}
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6 mb-6">
        <div className="w-full">
          <PatientPieChart />
        </div>
        <div className="w-full">
          <PatientBarChart />
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 sm:grid-cols-1 md:grid-cols-1 gap-1 mb-6">
        <div className="w-full">
          <Doctors />
        </div>
        <div className="w-full">
          <Patients />
        </div>
      </div>
    </div>
  )
}