import React, { useState } from "react";
import { FaEdit } from "react-icons/fa";
import { FaTrash } from "react-icons/fa6";
import { MdAdd } from "react-icons/md";
import { useNavigate } from "react-router-dom";


export default function Appointments() {
    const navigate = useNavigate();
  
  const appointments =[
    {
      id: 1,
      patient: "John Doe",
      doctor: "Dr. Smith",
      date: "2025-08-25",
      time: "10:00 AM",
      status: "Pending",
    },
    {
      id: 2,
      patient: "Jane Brown",
      doctor: "Dr. Adams",
      date: "2025-08-26",
      time: "02:00 PM",
      status: "Confirmed",
    },
  ];

  return (
    <div className="w-full mt-5 p-3 rounded-2xl bg-white shadow">
      <div className="flex justify-between items-center mb-4">
        <h1 className="text-sm sm:text-xl font-semibold">Appointments</h1>
        <button
          onClick={() => navigate("/addAppointments")}
          className="flex items-center gap-1 text-blue-600 hover:text-blue-800"
        >
          <MdAdd className="text-xl sm:text-2xl" />
          <span className="text-xs sm:text-sm font-medium">Add Appointments</span>
        </button>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left border border-gray-200">
          <thead className="bg-gray-100 text-[12px] font-semibold">
            <tr>
              <th className="p-2 border-b">Patient</th>
              <th className="p-2 border-b">Doctor</th>
              <th className="p-2 border-b">Date</th>
              <th className="p-2 border-b">Time</th>
              <th className="p-2 border-b">Status</th>
              <th className="p-2 border-b text-center">Actions</th>
            </tr>
          </thead>
          <tbody className="text-[12px]">
            {appointments.map((appt) => (
              <tr key={appt.id} className="border-t">
                <td className="p-2 border-b">{appt.patient}</td>
                <td className="p-2 border-b">{appt.doctor}</td>
                <td className="p-2 border-b">{appt.date}</td>
                <td className="p-2 border-b">{appt.time}</td>
                <td className="p-2 border-b">{appt.status}</td>
                <td className="py-5 px-2 border-b ">
                  <div className="flex justify-center gap-4">
                    <button className="text-gray-600 hover:text-blue-600 text-xs">
                      <FaEdit />
                    </button>
                    <button className="text-gray-600 hover:text-red-600 text-xs">
                      <FaTrash />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
