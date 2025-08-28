import { FaEdit } from "react-icons/fa";
import { FaTrash } from "react-icons/fa6";
import React from "react";

export default function Doctors() {
  const docs = [
    { name: "Dr. Smith", department: "Cardiology", status: "Active" },
    { name: "Dr. Jane", department: "Neurology", status: "On Leave" },
    { name: "Dr. Doe", department: "Pediatrics", status: "Active" },
    { name: "Dr. Alex", department: "Orthopedics", status: "Retired" }
  ];

  return (
    <div className="mt-5 rounded-2xl w-full">
      <table className="w-full border border-gray-300 text-left rounded-xl text-[10px] sm:text-xs md:text-sm">
        <thead className="bg-gray-100">
          <tr className="text-gray-700 uppercase">
            <th className="px-1.5 py-2 sm:px-3 sm:py-2 border border-gray-300">
              Doctor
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
          {docs.map((doc, index) => (
            <tr key={index}>
              <td className="px-1.5 py-2 sm:px-3 sm:py-2 border border-gray-200">
                {doc.name}
              </td>
              <td className="px-1.5 py-2 sm:px-3 sm:py-2 border border-gray-200">
                {doc.department}
              </td>
              <td className="px-1.5 py-2 sm:px-3 sm:py-2 border border-gray-200">
                {doc.status}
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
