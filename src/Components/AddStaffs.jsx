import AddForm from "./AddForm";
import React from "react";

export default function AddDoctors() {
  return (
    <AddForm
      formTitle="Add Staffs"
      navigateTo="/staffs"
      fields={[
        { name: "name", placeholder: "Name" },
        { name: "department", placeholder: "Department" },
        { name: "status", placeholder: "Status" },
        { name: "age", placeholder: "age" },
        { name: "email", placeholder: "email" },
        { name: "contact", placeholder: "contact" },
        { name: "address", placeholder: "address" },
      ]}
      onSubmit={(data) => {
        alert("Submitted staffs:", data);
      }}
    />
  );
}
