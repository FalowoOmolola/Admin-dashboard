import React from "react";
import { BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid, Legend, ResponsiveContainer } from "recharts";

const data = [
  { name: "Doctors", value: 700 },
  { name: "Nurses", value: 600 },
  { name: "Volunteer", value: 1600 },
  { name: "Pharmacist", value: 1400 },
  { name: "Dieticians", value: 600 },
  { name: "Others", value: 100 },
];
const totalEmployees = data.reduce((acc, item) => acc + item.value, 0)

function PatientBarChart() {
  return (
    <div className="border border-gray-300 rounded-lg p-5 w-full md:w-full h-[400px] text-xs sm:text-sm md:text-base">
      <h2 className="text-base md:text-lg lg:text-xl font-semibold mb-2">Employees</h2>

      <div className="text-right leading-tight mb-4">
        <p className="text-xs md:text-sm text-gray-600">Total Employees</p>
        <h4 className="text-base md:text-lg lg:text-xl font-bold">{totalEmployees}</h4>
      </div>

      <div className="h-[250px] w-full flex items-center text-xs md:text-sm lg:text-base">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="name" />
            <YAxis />
            <Tooltip />
            <Legend />
            <Bar dataKey="value" fill="#3057d3" radius={[5, 5, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

export default PatientBarChart;

