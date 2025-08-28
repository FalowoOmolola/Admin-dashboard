import { useNavigate } from "react-router-dom";
import React, { useState } from "react";
import InputField from "./Inputfield";

export default function AddForm({ formTitle, fields, onSubmit, navigateTo }) {
  const navigate = useNavigate();

  const initialData = fields.reduce((acc, field) => {
    acc[field.name] = "";
    return acc;
  }, {});

  const [formData, setFormData] = useState(initialData);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(formData);
    setFormData(initialData);
    if (navigateTo) navigate(navigateTo);
  };

  return (
    <div className="px-8 py-12 w-full md:px-8 sm:px-10 max-w-md mx-auto rounded-xl bg-white flex h-[90%] items-center justify-center">
      <div className="w-full">
        <div className="text-black text-xl sm:text-xl text-left mb-4 pb-3">
          <h2 className="font-semibold">
            {formTitle || "Add Entry"}
          </h2>
          <p  className="text-sm">Enter info to create new record</p>
        </div>

        <form onSubmit={handleSubmit} className="w-full flex flex-col gap-5">
          {fields.map((field, index) => (
            <InputField
              key={index}
              type={field.type || "text"}
              placeholder={field.placeholder}
              value={formData[field.name]}
              onChange={handleChange}
              name={field.name}
            />
          ))}

          <button
            type="submit"
            className="w-full max-w-[200px] h-10 bg-blue-600 text-white rounded-md font-semibold mx-auto hover:bg-gray-800 transition-colors duration-200"
          >
            Add
          </button>
        </form>
      </div>
    </div>
  );
}
