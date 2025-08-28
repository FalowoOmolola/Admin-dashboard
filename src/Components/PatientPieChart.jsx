import React from 'react';
import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  ResponsiveContainer
} from "recharts";

const data = [
  { name: "Admitted", value: 1340 },
  { name: "Discharged", value: 1550 },
  { name: "Transferred", value: 85 },
  { name: "Follow-up", value: 480 },
];

const COLORS = ["#3057d3", "#818ebc", "#9199a1", "#6080fe"];
const totalPatient = data.reduce((acc, item) => acc + item.value, 0);

const CustomLegend = ({ data, colors }) => {
  return (
    <div className="flex flex-col gap-2">
      {data.map((item, index) => (
        <div key={index} className="flex items-center justify-between gap-2">
          <div
            className="w-4 h-4 rounded-full"
            style={{ backgroundColor: colors[index % colors.length] }}
          ></div>
          <span className="flex-1 font-medium text-sm">{item.name}</span>
          <span className="font-bold text-primary">{item.value}</span>
        </div>
      ))}
    </div>
  );
};

function PatientPieChart() {
  return (
    <div className="border border-gray-300 rounded-lg lg:pt-5 sm:pt-0 px-5 h-[400px] w-full md:w-full pb-20">
      <h2 className="text-base md:text-lg lg:text-xl font-semibold mb-2">Patients</h2>

      <div className="text-right leading-tight mb-4">
        <p className="text-xs md:text-sm text-gray-600">Total Patients</p>
        <h4 className="text-base md:text-lg lg:text-xl font-bold">{totalPatient}</h4>
      </div>

      <div className="flex flex-col md:flex-row items-center justify-between h-[300px] text-xs md:text-sm lg:text-base">
        <div className="w-full md:w-1/2 h-full">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={data}
                dataKey="value"
                nameKey="name"
                cx="40%"
                cy="50%"
                innerRadius={50}         
                outerRadius={70}        
                paddingAngle={3}
              >
                {data.map((_, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>

        <div className="w-full md:w-1/2 mt-10 md:mt-0 md:pl-6 ">
          <CustomLegend data={data} colors={COLORS} />
        </div>
      </div>
    </div>
  );
}

export default PatientPieChart;
