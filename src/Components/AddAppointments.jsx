import React from "react";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
export default function AddAppointments() {
  const navigate = useNavigate();
  const [appointments, setAppointments] = useState([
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
  ]);

  const [formData, setFormData] = useState({
    patient: "",
    doctor: "",
    date: "",
    time: "",
    status: "Pending",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setAppointments([...appointments, { id: Date.now(), ...formData }]);
    setFormData({
      patient: "",
      doctor: "",
      date: "",
      time: "",
      status: "Pending",
    });
    navigate("/appointments");
  };
  return (
    <div className="px-8 py-12 w-full md:px-8 sm:px-10 max-w-md mx-auto rounded-xl bg-white flex h-[90%] items-center justify-center">
      <div className="w-full">
        <div className="text-black text-xl sm:text-xl text-left pl-[15px] mb-4 pb-3">
          <h2 className="font-semibold">Add Appointment</h2>
          <p className="text-sm">Enter info to create new record</p>
        </div>
        <form
          onSubmit={handleSubmit}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-4 bg-white p-4 rounded shadow mb-6"
        >
          <input
            type="text"
            name="patient"
            value={formData.patient}
            onChange={handleChange}
            placeholder="Patient Name"
            className="border p-2 rounded w-full sm:w-full"
            required
          />
          <input
            type="text"
            name="doctor"
            value={formData.doctor}
            onChange={handleChange}
            placeholder="Doctor Name"
            className="border p-2 rounded w-full sm:w-full"
            required
          />
          <input
            type="date"
            name="date"
            value={formData.date}
            onChange={handleChange}
            className="border p-2 rounded w-full sm:w-full"
            required
          />
          <input
            type="time"
            name="time"
            value={formData.time}
            onChange={handleChange}
            className="border p-2 rounded w-full sm:w-full"
            required
          />
          <select
            name="status"
            value={formData.status}
            onChange={handleChange}
            className="border p-2 rounded w-full sm:w-full"
          >
            <option>Pending</option>
            <option>Confirmed</option>
            <option>Completed</option>
            <option>Cancelled</option>
          </select>
          <button
            type="submit"
            className="bg-blue-600 text-white p-2 rounded w-full sm:w-full hover:bg-blue-700"
          >
            Add Appointment
          </button>
        </form>
      </div>
    </div>
  );
}
