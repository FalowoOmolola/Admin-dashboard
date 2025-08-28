import React from 'react'; 
import { FaEdit } from "react-icons/fa";
import { FaTrash } from "react-icons/fa6";
import { GiMailShirt } from 'react-icons/gi';
import { MdAdd } from 'react-icons/md';
import { useNavigate } from 'react-router-dom';

export default function StaffsPage() {
  const navigate = useNavigate()
  const Staffs = [
    { name: "John Doe", department: "Cardiology", status: "Active", email:"Johndoe@gmail.com", contact:"09087634563" },
    { name: "Jane Smith", department: "Neurology", status: "On Leave", email:"Johndoe@gmail.com", contact:"09087634563" },
    { name: "Michael Brown", department: "Oncology", status: "Inactive", email:"Johndoe@gmail.com", contact:"09087634563"},
    { name: "Sarah Johnson", department: "Pediatrics", status: "Active", email:"Johndoe@gmail.com", contact:"09087634563" },
  ];

  return (
    <div className="w-full mt-5 p-3 rounded-2xl bg-white shadow">
      <div className="flex justify-between items-center mb-4">
        <h1 className="text-sm sm:text-xl font-semibold ">Staffs</h1>
        <button
            onClick={() => navigate("/addPatients")}
            className="flex items-center gap-1 text-blue-600 hover:text-blue-800"
          >
            <MdAdd className="text-xl sm:text-2xl" />
            <span className="text-xs sm:text-sm font-medium">Add Staffs</span>
          </button>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-left border border-gray-200">
          <thead className="bg-gray-100 text-xs font-semibold">
            <tr>
              <th className="p-2 border-b">Name</th>
              <th className="p-2 border-b">Department</th>
              <th className="p-2 border-b">Status</th>
              <th className="p-2 border-b">Email</th>
              <th className="p-2 border-b">Contact</th>
              <th className="p-2 border-b text-center">Actions</th>
            </tr>
          </thead>
          <tbody className="text-xs">
            {Staffs.map((staff, index) => (
              <tr key={index} className="hover:bg-gray-50">
                <td className="p-2 border-b">{staff.name}</td>
                <td className="p-2 border-b">{staff.department}</td>
                <td className="p-2 border-b">{staff.status}</td>
                <td className="p-2 border-b">{staff.email}</td>
                <td className="p-2 border-b">{staff.contact}</td>
                <td className="px-2 py-4 border-b">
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
