import { useEffect, useState } from "react";

export default function Students({
  students,
  searchStudents,
  setSearchStudents,
  openEditModal,
  deleteStudent,
  editModal,
  editName,
  setEditName,
  saveEdit,
  closeModal,
  setEditModal,
}) {
  const filtered = students.filter((s) =>
    s.name.toLowerCase().includes(searchStudents.toLowerCase()),
  );

  return (
    <div className="container">
      <h1>Student Management</h1>

      {/* SEARCH */}
      <div className="card">
        <input
          type="text"
          placeholder="Search by name..."
          value={searchStudents}
          onChange={(e) => setSearchStudents(e.target.value)}
        />
      </div>

      <div className="students-grid">
        {filtered.length > 0 ? (
          filtered.map((s) => {
            const days = Object.keys(s.attendance || {}).length;

            const present = Object.values(s.attendance || {}).filter(
              (v) => v === "Present",
            ).length;

            const rate = days > 0 ? Math.round((present / days) * 100) : 0;

            return (
              <div key={s.roll} className="student-card">
                <h3>{s.name}</h3>

                <p>
                  Roll: {s.roll}
                  <br />
                  Attendance: {rate}% ({present}/{days})
                </p>

                <div className="student-actions">
                  <button
                    className="btn-secondary"
                    onClick={() => openEditModal(s.roll)}
                  >
                    Edit
                  </button>

                  <button
                    className="btn-danger"
                    onClick={() => deleteStudent(s.roll)}
                  >
                    Delete
                  </button>
                </div>
              </div>
            );
          })
        ) : (
          <div className="empty-msg">
            <p>No students added yet.</p>
            <a href="/" className="link">
              Add your first student →
            </a>
          </div>
        )}
      </div>

      {editModal && (
        <div className="modal">
          <div className="modal-box">
            <h3>Edit Student</h3>

            <input
              type="text"
              value={editName}
              onChange={(e) => setEditName(e.target.value)}
              placeholder="Student Name"
            />

            <div className="modal-buttons">
              <button className="btn-secondary" onClick={closeModal}>
                Cancel
              </button>

              <button className="btn-primary" onClick={saveEdit}>
                Save
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
