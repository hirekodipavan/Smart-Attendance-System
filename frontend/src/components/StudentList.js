import React, { useEffect, useState } from "react";
import axios from "axios";

function StudentList({
  refresh,
  refreshList,
  simpleView,
}) {
  const [students, setStudents] = useState([]);

  const [selectedStudent, setSelectedStudent] =
    useState(null);

  // 📅 DATE
  const [date, setDate] = useState("");

  // 📚 SUBJECT
  const [subject, setSubject] =
    useState("");

  const fetchStudents = async () => {
    const res = await axios.get(
      "http://localhost:5000/students"
    );

    const sorted = res.data.sort(
      (a, b) =>
        Number(a.rollNo) -
        Number(b.rollNo)
    );

    setStudents(sorted);
  };

  useEffect(() => {
    fetchStudents();
  }, [refresh]);

  // ✅ ADD ATTENDANCE
  const addDate = async () => {
    if (!date || !subject)
      return alert(
        "Select date and subject"
      );

    try {
      await axios.post(
        "http://localhost:5000/students/add-date",
        {
          date,
          subject,
        }
      );

      fetchStudents();

      refreshList();

      alert(
        `${subject} attendance added`
      );

      setDate("");
    } catch (err) {
      alert(
        err.response?.data?.message ||
          "Error adding attendance"
      );
    }
  };

  // ➕ MARK PRESENT
  const markPresent = async (id) => {
    try {
      await axios.post(
        `http://localhost:5000/students/mark-present/${id}`,
        {
          subject,
        }
      );

      fetchStudents();

      refreshList();
    } catch (err) {
      console.log(err);
    }
  };

  // ❌ DELETE STUDENT
  const deleteStudent = async (id) => {
    const confirmDelete =
      window.confirm(
        "Delete this student?"
      );

    if (!confirmDelete) return;

    try {
      await axios.delete(
        `http://localhost:5000/students/${id}`
      );

      setSelectedStudent(null);

      fetchStudents();

      refreshList();
    } catch (err) {
      console.log(err);
    }
  };

  // 📊 SUBJECT DATA
  const attendanceData =
    selectedStudent?.subjects?.[
      subject
    ]?.attendance || [];

  const totalColumns = Math.ceil(
    attendanceData.length / 10
  );

  return (
    <div>
      <h2>Student List</h2>

      {/* SIMPLE VIEW */}
      {simpleView && (
        <div
          style={{
            background: "white",
            padding: "20px",
            borderRadius: "10px",
          }}
        >
          <table>
            <thead>
              <tr>
                <th>Roll No</th>

                <th>Name</th>

                <th>Delete</th>
              </tr>
            </thead>

            <tbody>
              {students.map((s) => (
                <tr key={s._id}>
                  <td>{s.rollNo}</td>

                  <td>{s.name}</td>

                  <td>
                    <button
                      onClick={() =>
                        deleteStudent(
                          s._id
                        )
                      }
                      style={{
                        background:
                          "red",
                      }}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* ATTENDANCE VIEW */}
      {!simpleView && (
        <>
          {/* CONTROLS */}
          <div
            style={{
              marginBottom: "15px",
              display: "flex",
              gap: "10px",
              flexWrap: "wrap",
            }}
          >
            {/* DATE */}
            <input
              type="date"
              value={date}
              onChange={(e) =>
                setDate(
                  e.target.value
                )
              }
            />

            {/* SUBJECT */}
            <select
              value={subject}
              onChange={(e) =>
                setSubject(
                  e.target.value
                )
              }
            >
              <option value="">
                Select Subject
              </option>

              <option value="AI">
                AI
              </option>

              <option value="WCMS">
                WCMS
              </option>

              <option value="PHP">
                PHP
              </option>

              <option value="MAD">
                MAD
              </option>
            </select>

            {/* BUTTON */}
            <button
              onClick={addDate}
            >
              Add Attendance
            </button>
          </div>

          {/* CURRENT SESSION */}
          <div
            className="session-box"
          >
            Current Session:
            {" "}
            {date || "No Date"} |
            Subject:
            {" "}
            {subject ||
              "No Subject"}
          </div>

          {/* TABLE */}
          <table>
            <thead>
              <tr>
                <th>Roll No</th>

                <th>Name</th>

                <th>Total</th>

                <th>Present</th>

                <th>%</th>

                <th>Mark</th>

                <th>View</th>
              </tr>
            </thead>

            <tbody>
              {students.map((s) => {
                const sub =
                  s.subjects?.[
                    subject
                  ];

                const total =
                  sub?.totalClasses ||
                  0;

                const present =
                  sub?.present || 0;

                const percent =
                  total > 0
                    ? (
                        (present /
                          total) *
                        100
                      ).toFixed(2)
                    : 0;

                return (
                  <tr key={s._id}>
                    <td>
                      {s.rollNo}
                    </td>

                    <td>{s.name}</td>

                    <td>{total}</td>

                    <td>
                      {present}
                    </td>

                    <td>
                      {percent}%
                    </td>

                    <td>
                      <button
                        onClick={() =>
                          markPresent(
                            s._id
                          )
                        }
                      >
                        ➕
                      </button>
                    </td>

                    <td>
                      <button
                        onClick={() =>
                          setSelectedStudent(
                            selectedStudent?._id ===
                              s._id
                              ? null
                              : s
                          )
                        }
                      >
                        {selectedStudent?._id ===
                        s._id
                          ? "Close"
                          : "View"}
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>

          {/* DETAIL VIEW */}
          {selectedStudent && (
            <div
              style={{
                marginTop: "30px",
                background:
                  "white",
                padding: "20px",
                borderRadius:
                  "10px",
              }}
            >
              <h3>
                {
                  selectedStudent.name
                }{" "}
                - {subject} Attendance
              </h3>

              <button
                onClick={() =>
                  deleteStudent(
                    selectedStudent._id
                  )
                }
                style={{
                  background: "red",
                  marginRight:
                    "10px",
                }}
              >
                Delete Student
              </button>

              <button
                onClick={() =>
                  setSelectedStudent(
                    null
                  )
                }
              >
                Close
              </button>

              <table
                border="1"
                style={{
                  marginTop:
                    "20px",
                }}
              >
                <thead>
                  <tr>
                    {Array.from({
                      length:
                        totalColumns,
                    }).map(
                      (_, i) => (
                        <React.Fragment
                          key={i}
                        >
                          <th>
                            Date
                          </th>

                          <th>
                            Status
                          </th>
                        </React.Fragment>
                      )
                    )}
                  </tr>
                </thead>

                <tbody>
                  {Array.from({
                    length: 10,
                  }).map(
                    (
                      _,
                      rowIndex
                    ) => (
                      <tr
                        key={
                          rowIndex
                        }
                      >
                        {Array.from({
                          length:
                            totalColumns,
                        }).map(
                          (
                            _,
                            colIndex
                          ) => {
                            const item =
                              attendanceData[
                                colIndex *
                                  10 +
                                  rowIndex
                              ];

                            return (
                              <React.Fragment
                                key={
                                  colIndex
                                }
                              >
                                <td>
                                  {item
                                    ? item.date
                                    : ""}
                                </td>

                                <td
                                  style={{
                                    color:
                                      item?.status ===
                                      "present"
                                        ? "green"
                                        : "red",

                                    fontWeight:
                                      "bold",
                                  }}
                                >
                                  {item
                                    ? item.status
                                    : ""}
                                </td>
                              </React.Fragment>
                            );
                          }
                        )}
                      </tr>
                    )
                  )}
                </tbody>
              </table>
            </div>
          )}
        </>
      )}
    </div>
  );
}

export default StudentList;