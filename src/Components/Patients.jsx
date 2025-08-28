import React from 'react';
import { FaEdit } from "react-icons/fa";
import { FaTrash } from "react-icons/fa6";

export default function Patients() {
  const patientsRecs = [
    { name: "John Doe", department: "Cardiology", status: "Admitted" },
    { name: "Jane Smith", department: "Neurology", status: "Discharged" },
    { name: "Michael Lee", department: "Oncology", status: "Follow-up" },
    { name: "Sarah Adams", department: "Pediatrics", status: "Transferred" }
  ];

  return (
    <div className="mt-5 rounded-2xl w-full">
      <table className="w-full border border-gray-300 text-left rounded-xl text-[10px] sm:text-xs md:text-sm">
        <thead className="bg-gray-100">
          <tr className="text-gray-700 uppercase">
            <th className="px-1.5 py-2 sm:px-3 sm:py-2 border border-gray-300">
              Name
            </th>
            <th className="px-1.5 py-2 sm:px-3 sm:py-2 border border-gray-300">
              Department
            </th>
            <th className="px-1.5 py-2 sm:px-3 sm:py-2 border border-gray-300">
              Status
            </th>
            <th className="px-1.5 py-2 sm:px-3 sm:py-2 border border-gray-300 text-center">
              Actions
            </th>
          </tr>
        </thead>
        <tbody className="text-gray-700">
          {patientsRecs.map((patientsRec, index) => (
            <tr key={index}>
              <td className="px-1.5 py-2 sm:px-3 sm:py-2 border border-gray-200">
                {patientsRec.name}
              </td>
              <td className="px-1.5 py-2 sm:px-3 sm:py-2 border border-gray-200">
                {patientsRec.department}
              </td>
              <td className="px-1.5 py-2 sm:px-3 sm:py-2 border border-gray-200">
                {patientsRec.status}
              </td>
              <td className="px-1.5 py-2 sm:px-3 sm:py-2 border border-gray-200">
                <div className="flex items-center justify-center gap-3">
                  <button className="text-gray-500 hover:text-blue-600 text-[11px] sm:text-xs">
                    <FaEdit />
                  </button>
                  <button className="text-gray-500 hover:text-red-600 text-[11px] sm:text-xs">
                    <FaTrash />
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
