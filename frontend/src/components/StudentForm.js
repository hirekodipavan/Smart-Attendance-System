import React, {
  useState,
} from "react";

import axios from "axios";

function StudentForm({
  refreshList,
}) {
  const [name, setName] =
    useState("");

  const [rollNo, setRollNo] =
    useState("");

  const [password, setPassword] =
    useState("");

  const handleSubmit = async (
    e
  ) => {
    e.preventDefault();

    try {
      await axios.post(
        "http://localhost:5000/students",
        {
          name,

          rollNo: Number(
            rollNo
          ),

          password,
        }
      );

      alert(
        "Student Added Successfully"
      );

      setName("");

      setRollNo("");

      setPassword("");

      refreshList();
    } catch (err) {
      alert(
        "Student already exists"
      );
    }
  };

  return (
    <div className="form-container">
      <h2>Add Student</h2>

      <form
        onSubmit={handleSubmit}
        style={{
          display: "flex",

          flexDirection:
            "column",

          gap: "15px",

          maxWidth: "400px",
        }}
      >
        {/* NAME */}
        <input
          type="text"
          placeholder="Student Name"
          value={name}
          onChange={(e) =>
            setName(
              e.target.value
            )
          }
        />

        {/* ROLL NO */}
        <input
          type="number"
          placeholder="Roll No"
          value={rollNo}
          onChange={(e) =>
            setRollNo(
              e.target.value
            )
          }
        />

        {/* PASSWORD */}
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) =>
            setPassword(
              e.target.value
            )
          }
        />

        {/* BUTTON */}
        <button type="submit">
          Add Student
        </button>
      </form>
    </div>
  );
}

export default StudentForm;