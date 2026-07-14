import React, { useEffect, useState } from "react";
import axios from "axios";

import { Bar, Pie } from "react-chartjs-2";

import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  ArcElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  ArcElement,
  Title,
  Tooltip,
  Legend
);

function Dashboard({ refresh }) {
  const [students, setStudents] = useState([]);

  // 🔥 SUBJECT SELECT
  const [subject, setSubject] =
    useState("ALL");

  const fetchStudents = async () => {
    try {
      const res = await axios.get(
        "http://localhost:5000/students"
      );

      setStudents([...res.data]);
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    fetchStudents();
  }, [refresh]);

  // 🔥 ATTENDANCE %
  const attendance = students.map((s) => {
    let total = 0;
    let present = 0;

    if (subject === "ALL") {
      ["AI", "WCMS", "PHP", "MAD"].forEach(
        (sub) => {
          total +=
            s.subjects?.[sub]
              ?.totalClasses || 0;

          present +=
            s.subjects?.[sub]
              ?.present || 0;
        }
      );
    } else {
      total =
        s.subjects?.[subject]
          ?.totalClasses || 0;

      present =
        s.subjects?.[subject]
          ?.present || 0;
    }

    return total > 0
      ? ((present / total) * 100).toFixed(
          2
        )
      : 0;
  });

  // 🔥 NAMES
  const names = students.map(
    (s) => s.name
  );

  // 🔥 RISK COUNTS
  let safe = 0;
  let warning = 0;
  let danger = 0;

  students.forEach((s) => {
    let total = 0;
    let present = 0;

    if (subject === "ALL") {
      ["AI", "WCMS", "PHP", "MAD"].forEach(
        (sub) => {
          total +=
            s.subjects?.[sub]
              ?.totalClasses || 0;

          present +=
            s.subjects?.[sub]
              ?.present || 0;
        }
      );
    } else {
      total =
        s.subjects?.[subject]
          ?.totalClasses || 0;

      present =
        s.subjects?.[subject]
          ?.present || 0;
    }

    const percent =
      total > 0
        ? (present / total) * 100
        : 0;

    if (percent >= 80) safe++;
    else if (percent >= 60) warning++;
    else danger++;
  });

  // 📊 BAR CHART
  const attendanceData = {
    labels: names,

    datasets: [
      {
        label: `${subject} Attendance %`,

        data: attendance,

        backgroundColor:
          "rgba(54,162,235,0.6)",
      },
    ],
  };

  // 🥧 PIE CHART
  const pieData = {
    labels: [
      "Safe",
      "Warning",
      "Danger",
    ],

    datasets: [
      {
        data: [safe, warning, danger],

        backgroundColor: [
          "green",
          "orange",
          "red",
        ],
      },
    ],
  };

  const options = {
    responsive: true,

    scales: {
      y: {
        beginAtZero: true,
        max: 100,
      },
    },
  };

  return (
    <div>
      {/* 🔥 SUBJECT SELECT */}
      <div
        style={{
          marginBottom: "20px",
        }}
      >
        <select
          value={subject}
          onChange={(e) =>
            setSubject(
              e.target.value
            )
          }
          style={{
            padding: "10px",
          }}
        >
          <option value="ALL">
            ALL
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
      </div>

      {/* 📊 ATTENDANCE CHART */}
      <div
        className="chart-container"
        style={{
          background: "white",
          padding: "20px",
          borderRadius: "10px",
          marginBottom: "30px",
        }}
      >
        <h2>
          {subject} Attendance
          Analysis
        </h2>

        <Bar
          data={attendanceData}
          options={options}
        />
      </div>

      {/* 🥧 DANGER PIE CHART */}
      <div
        className="chart-container"
        style={{
          background: "white",
          padding: "20px",
          borderRadius: "10px",
        }}
      >
        <h2>
          Student Risk Analysis
        </h2>

        <div
          style={{
            width: "400px",
            margin: "auto",
          }}
        >
          <Pie data={pieData} />
        </div>
      </div>
    </div>
  );
}

export default Dashboard;