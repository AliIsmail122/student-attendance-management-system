import React, { useEffect, useState } from "react";

import { Routes, Route } from "react-router-dom";
import { NavLink } from "react-router-dom";

import Attendence from "./components/Attendence";
import Dashboard from "./components/Dashboard";
import Students from "./components/Students";
import Navbar from "./components/Navbar";

function App() {
  const [students, setStudents] = useState([]);
  const [currentRoll, setCurrentRoll] = useState(1);

  const [studentName, setStudentName] = useState("");
  const [searchInput, setSearchInput] = useState("");
  const [searchStudents, setSearchStudents] = useState("");

  const [attendanceDate, setAttendanceDate] = useState(
    new Date().toISOString().split("T")[0],
  );

  const [editModal, setEditModal] = useState(false);
  const [editRoll, setEditRoll] = useState(null);
  const [editName, setEditName] = useState("");

  // =========================
  // LOAD DATA
  // =========================
  useEffect(() => {
    const saved = localStorage.getItem("students");

    if (saved) {
      const parsed = JSON.parse(saved);

      setStudents(parsed);

      if (parsed.length > 0) {
        setCurrentRoll(Math.max(...parsed.map((s) => s.roll)) + 1);
      }
    }
  }, []);

  useEffect(() => {
    localStorage.setItem("students", JSON.stringify(students));
  }, [students]);

  const getToday = () => {
    return new Date().toISOString().split("T")[0];
  };

  const changeDate = (days) => {
    const current = new Date(attendanceDate);

    current.setDate(current.getDate() + days);

    setAttendanceDate(current.toISOString().split("T")[0]);
  };

  const goToToday = () => {
    setAttendanceDate(getToday());
  };
  const openEditModal = (roll) => {
    const student = students.find((s) => s.roll === roll);
    if (!student) return;

    setEditRoll(roll);
    setEditName(student.name);
    setEditModal(true);
  };

  const deleteStudent = (roll) => {
    setStudents(students.filter((s) => s.roll !== roll));
  };

  const addStudent = () => {
    const name = studentName.trim();

    if (!name) {
      alert("Please enter a student name");
      return;
    }

    if (students.some((s) => s.name.toLowerCase() === name.toLowerCase())) {
      alert("Student already exists!");
      return;
    }

    const newStudent = {
      roll: currentRoll,
      name,
      attendance: {},
    };

    setStudents([...students, newStudent]);
    setCurrentRoll(currentRoll + 1);
    setStudentName("");
  };

  const markAttendance = (roll, status) => {
    const updated = students.map((student) => {
      if (student.roll === roll) {
        return {
          ...student,
          attendance: {
            ...student.attendance,
            [attendanceDate]: status,
          },
        };
      }

      return student;
    });

    setStudents(updated);
  };

  const closeModal = () => {
    setEditModal(false);
  };

  const saveEdit = () => {
    if (!editName.trim()) {
      alert("Name cannot be empty");
      return;
    }

    const updated = students.map((student) => {
      if (student.roll === editRoll) {
        return {
          ...student,
          name: editName,
        };
      }

      return student;
    });

    setStudents(updated);
    closeModal();
  };

  const filteredAttendance = students.filter((s) =>
    s.name.toLowerCase().includes(searchInput.toLowerCase()),
  );

  const stats = {
    total: filteredAttendance.length,

    present: filteredAttendance.filter(
      (s) => s.attendance?.[attendanceDate] === "Present",
    ).length,

    absent: filteredAttendance.filter(
      (s) => s.attendance?.[attendanceDate] === "Absent",
    ).length,
  };
  const today = new Date().toISOString().split("T")[0];

  const dashPresent = students.filter(
    (s) => s.attendance?.[today] === "Present",
  ).length;

  const dashAbsent = students.filter(
    (s) => s.attendance?.[today] === "Absent",
  ).length;

  const total = students.length;

  const todayRate = total > 0 ? Math.round((dashPresent / total) * 100) : 0;
  const topStudents = students
    .map((s) => {
      const days = Object.keys(s.attendance || {}).length;

      const present = Object.values(s.attendance || {}).filter(
        (v) => v === "Present",
      ).length;

      const rate = days > 0 ? Math.round((present / days) * 100) : 0;

      return {
        ...s,
        days,
        present,
        rate,
      };
    })
    .filter((s) => s.days > 0)
    .sort((a, b) => b.rate - a.rate)
    .slice(0, 5);

  const recentActivities = [];

  students.forEach((s) => {
    Object.entries(s.attendance || {}).forEach(([date, status]) => {
      recentActivities.push({
        name: s.name,
        date,
        status,
        time: new Date(date).getTime(),
      });
    });
  });

  recentActivities.sort((a, b) => b.time - a.time);

  return (
    <>
      <Navbar />

      <Routes>
        <Route
          path="/"
          element={
            <Attendence
              students={students}
              filteredAttendance={filteredAttendance}
              attendanceDate={attendanceDate}
              stats={stats}
              studentName={studentName}
              setStudentName={setStudentName}
              addStudent={addStudent}
              searchInput={searchInput}
              setSearchInput={setSearchInput}
              setAttendanceDate={setAttendanceDate}
              changeDate={changeDate}
              goToToday={goToToday}
              markAttendance={markAttendance}
              editModal={editModal}
              editName={editName}
              setEditName={setEditName}
              saveEdit={saveEdit}
              closeModal={closeModal}
            />
          }
        />

        <Route
          path="/dashboard"
          element={
            <Dashboard
              todayRate={todayRate}
              stats={{
                total: students.length,
                present: dashPresent,
                absent: dashAbsent,
                pending: total - dashPresent - dashAbsent,
              }}
              topStudents={topStudents}
              recentActivities={recentActivities}
            />
          }
        />
        <Route
          path="/students"
          element={
            <Students
              students={students}
              searchStudents={searchStudents}
              setSearchStudents={setSearchStudents}
              openEditModal={openEditModal}
              deleteStudent={deleteStudent}
              editModal={editModal}
              editName={editName}
              setEditName={setEditName}
              saveEdit={saveEdit}
              closeModal={closeModal}
              setEditModal={setEditModal}
            />
          }
        />
      </Routes>
    </>
  );
}

export default App;
