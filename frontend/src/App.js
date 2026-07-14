import React, { useState } from "react";
import Login from "./components/Login";
import StudentForm from "./components/StudentForm";
import StudentList from "./components/StudentList";
import Dashboard from "./components/Dashboard";
import "./App.css";

import { Pie } from "react-chartjs-2";

import { Chart as ChartJS, ArcElement, Tooltip, Legend } from "chart.js";

ChartJS.register(ArcElement, Tooltip, Legend);

function App() {
  const [user, setUser] = useState(null);

  const [refresh, setRefresh] = useState(false);

  const [page, setPage] = useState("dashboard");

  const refreshList = () => {
    setRefresh(!refresh);
  };

  // LOGOUT
  const handleLogout = () => {
    setUser(null);

    setPage("dashboard");
  };

  // LOGIN
  if (!user) {
    return (
      <Login
        setUser={(loggedUser) => {
          setUser(loggedUser);

          if (loggedUser.role === "student") {
            setPage("student-dashboard");
          } else {
            setPage("dashboard");
          }
        }}
      />
    );
  }

  return (
    <div
      style={{
        display: "flex",
        minHeight: "100vh",
        background: "#f5f6fa",
      }}
    >
      {/* ================================= */}
      {/* TEACHER PANEL */}
      {/* ================================= */}

      {user.role === "teacher" && (
        <>
          {/* SIDEBAR */}
          <div
            style={{
              width: "250px",
              background: "#1e293b",
              color: "white",
              padding: "20px",
            }}
          >
            <h2
              style={{
                marginBottom: "30px",
              }}
            >
              Attendance System
            </h2>

            <div
              style={{
                display: "flex",
                flexDirection: "column",
                gap: "15px",
              }}
            >
              <button onClick={() => setPage("dashboard")} style={sidebarBtn}>
                Dashboard
              </button>

              <button onClick={() => setPage("students")} style={sidebarBtn}>
                Students
              </button>

              <button onClick={() => setPage("attendance")} style={sidebarBtn}>
                Attendance
              </button>

              <button onClick={() => setPage("charts")} style={sidebarBtn}>
                Charts
              </button>

              <button
                onClick={handleLogout}
                style={{
                  ...sidebarBtn,
                  background: "red",
                  marginTop: "30px",
                }}
              >
                Logout
              </button>
            </div>
          </div>

          {/* MAIN CONTENT */}
          <div
            style={{
              flex: 1,
              padding: "30px",
            }}
          >
            <h1>SVBCA College Nandadi - 6th Sem Attendance</h1>

            {/* DASHBOARD */}
            {page === "dashboard" && (
              <>
                <div
                  style={{
                    background: "white",
                    padding: "20px",
                    borderRadius: "10px",
                    marginBottom: "30px",
                    boxShadow: "0px 0px 10px rgba(0,0,0,0.1)",
                  }}
                >
                  <h2>Welcome Admin</h2>

                  <p>
                    Manage student attendance efficiently using the dashboard
                    system.
                  </p>
                </div>

                <div
                  style={{
                    display: "flex",
                    gap: "20px",
                    flexWrap: "wrap",
                  }}
                >
                  <div style={cardStyle}>
                    <h3>Subjects</h3>

                    <p>AI, WCMS, PHP, MAD</p>
                  </div>

                  <div style={cardStyle}>
                    <h3>Current Date</h3>

                    <p>{new Date().toLocaleDateString()}</p>
                  </div>

                  <div style={cardStyle}>
                    <h3>Attendance System</h3>

                    <p>Subject-wise Attendance Tracking</p>
                  </div>
                </div>
              </>
            )}

            {/* STUDENTS */}
            {page === "students" && (
              <>
                <StudentForm refreshList={refreshList} />

                <StudentList
                  refresh={refresh}
                  refreshList={refreshList}
                  simpleView={true}
                />
              </>
            )}

            {/* ATTENDANCE */}
            {page === "attendance" && (
              <StudentList refresh={refresh} refreshList={refreshList} />
            )}

            {/* CHARTS */}
            {page === "charts" && <Dashboard refresh={refresh} />}
          </div>
        </>
      )}

      {/* ================================= */}
      {/* STUDENT PANEL */}
      {/* ================================= */}

      {user.role === "student" && (
        <>
          {/* SIDEBAR */}
          <div
            style={{
              width: "250px",
              background: "#1e293b",
              color: "white",
              padding: "20px",
            }}
          >
            <h2
              style={{
                marginBottom: "30px",
              }}
            >
              Student Panel
            </h2>

            <div
              style={{
                display: "flex",
                flexDirection: "column",
                gap: "15px",
              }}
            >
              {/* DASHBOARD */}
              <button
                onClick={() => setPage("student-dashboard")}
                style={sidebarBtn}
              >
                Dashboard
              </button>

              {/* SUBJECTS */}
              <div>
                <button
                  onClick={() => setPage("student-subject")}
                  style={sidebarBtn}
                >
                  Subjects
                </button>

                {/* SUBJECT LIST */}
                {page === "student-subject" && (
                  <div
                    style={{
                      marginTop: "10px",

                      marginLeft: "15px",

                      display: "flex",

                      flexDirection: "column",

                      gap: "10px",
                    }}
                  >
                    <button
                      onClick={() =>
                        setUser({
                          ...user,
                          currentSubject: "ALL",
                        })
                      }
                      style={{
                        ...sidebarBtn,

                        background: "#475569",
                      }}
                    >
                      ALL
                    </button>

                    {["AI", "WCMS", "PHP", "MAD"].map((subject) => (
                      <button
                        key={subject}
                        onClick={() =>
                          setUser({
                            ...user,
                            currentSubject: subject,
                          })
                        }
                        style={{
                          ...sidebarBtn,

                          background: "#475569",
                        }}
                      >
                        {subject}
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {/* LOGOUT */}
              <button
                onClick={handleLogout}
                style={{
                  ...sidebarBtn,
                  background: "red",
                  marginTop: "30px",
                }}
              >
                Logout
              </button>
            </div>
          </div>

          {/* MAIN CONTENT */}
          <div
            style={{
              flex: 1,
              padding: "30px",
            }}
          >
            {/* DASHBOARD */}
            {page === "student-dashboard" && (
              <>
                <h2>Welcome {user.data.name}</h2>

                <div
                  style={{
                    display: "flex",

                    gap: "20px",

                    flexWrap: "wrap",

                    marginTop: "30px",
                  }}
                >
                  {/* OVERALL */}
                  <div style={cardStyle}>
                    <h3>Overall Attendance</h3>

                    <p>
                      <strong>Total:</strong>{" "}
                      {["AI", "WCMS", "PHP", "MAD"].reduce(
                        (t, s) =>
                          t + (user.data.subjects?.[s]?.totalClasses || 0),
                        0,
                      )}
                    </p>

                    <p>
                      <strong>Attended:</strong>{" "}
                      {["AI", "WCMS", "PHP", "MAD"].reduce(
                        (t, s) => t + (user.data.subjects?.[s]?.present || 0),
                        0,
                      )}
                    </p>

                    <p>
                      <strong>Percentage:</strong>{" "}
                      {(() => {
                        const total = ["AI", "WCMS", "PHP", "MAD"].reduce(
                          (t, s) =>
                            t + (user.data.subjects?.[s]?.totalClasses || 0),
                          0,
                        );

                        const present = ["AI", "WCMS", "PHP", "MAD"].reduce(
                          (t, s) => t + (user.data.subjects?.[s]?.present || 0),
                          0,
                        );

                        return total > 0
                          ? ((present / total) * 100).toFixed(2)
                          : 0;
                      })()}
                      %
                    </p>
                  </div>

                  {/* SUBJECT CARDS */}
                  {["AI", "WCMS", "PHP", "MAD"].map((subject) => {
                    const sub = user.data.subjects?.[subject];

                    const total = sub?.totalClasses || 0;

                    const present = sub?.present || 0;

                    const percent =
                      total > 0 ? ((present / total) * 100).toFixed(2) : 0;

                    return (
                      <div key={subject} style={cardStyle}>
                        <h3>{subject}</h3>

                        <p>
                          <strong>Total:</strong> {total}
                        </p>

                        <p>
                          <strong>Attended:</strong> {present}
                        </p>

                        <p>
                          <strong>%:</strong> {percent}%
                        </p>
                      </div>
                    );
                  })}
                </div>
              </>
            )}

            {/* SUBJECT DETAIL */}
            {page === "student-subject" && (
              <>
                {/* TABLE */}
                <table>
                  <thead>
                    <tr>
                      <th>Subject</th>

                      <th>Date</th>

                      <th>Status</th>
                    </tr>
                  </thead>

                  <tbody>
                    {(user.currentSubject === "ALL"
                      ? ["AI", "WCMS", "PHP", "MAD"].flatMap((sub) =>
                          (user.data.subjects?.[sub]?.attendance || []).map(
                            (a, i) => ({
                              ...a,
                              subject: sub,
                              id: `${sub}-${i}`,
                            }),
                          ),
                        )
                      : (
                          user.data.subjects?.[user.currentSubject]
                            ?.attendance || []
                        ).map((a, i) => ({
                          ...a,
                          subject: user.currentSubject,
                          id: i,
                        }))
                    ).map((a) => (
                      <tr key={a.id}>
                        <td>{a.subject}</td>

                        <td>{a.date}</td>

                        <td
                          style={{
                            color: a.status === "present" ? "green" : "red",

                            fontWeight: "bold",
                          }}
                        >
                          {a.status}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>

                {/* PIE CHART */}
                <div
                  style={{
                    width: "300px",

                    background: "white",

                    padding: "20px",

                    borderRadius: "10px",

                    marginTop: "30px",
                  }}
                >
                  <Pie
                    data={{
                      labels: ["Present", "Absent"],

                      datasets: [
                        {
                          data: (() => {
                            if (user.currentSubject === "ALL") {
                              const total = ["AI", "WCMS", "PHP", "MAD"].reduce(
                                (t, s) =>
                                  t +
                                  (user.data.subjects?.[s]?.totalClasses || 0),
                                0,
                              );

                              const present = [
                                "AI",
                                "WCMS",
                                "PHP",
                                "MAD",
                              ].reduce(
                                (t, s) =>
                                  t + (user.data.subjects?.[s]?.present || 0),
                                0,
                              );

                              return [present, total - present];
                            }

                            const sub =
                              user.data.subjects?.[user.currentSubject];

                            return [
                              sub?.present || 0,

                              (sub?.totalClasses || 0) - (sub?.present || 0),
                            ];
                          })(),

                          backgroundColor: ["green", "red"],
                        },
                      ],
                    }}
                  />
                </div>

                {/* NOTE */}
                <div
                  style={{
                    background: "#fff3cd",

                    padding: "15px",

                    borderRadius: "10px",

                    marginTop: "20px",
                  }}
                >
                  <strong>Attendance Note:</strong>

                  <p>Green indicates Present attendance.</p>

                  <p>Red indicates Absent attendance.</p>

                  <p>Minimum 75% attendance required for exams.</p>
                </div>
              </>
            )}
          </div>
        </>
      )}
    </div>
  );
}

// SIDEBAR BUTTON
const sidebarBtn = {
  padding: "12px",
  border: "none",
  borderRadius: "5px",
  cursor: "pointer",
  background: "#334155",
  color: "white",
  textAlign: "left",
};

// CARD STYLE
const cardStyle = {
  background: "white",
  padding: "20px",
  borderRadius: "10px",
  width: "250px",
  boxShadow: "0px 0px 10px rgba(0,0,0,0.1)",
};

export default App;
