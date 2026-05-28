export default function Attendence({
  students,
  filteredAttendance,
  attendanceDate,
  stats,

  studentName,
  setStudentName,
  addStudent,

  searchInput,
  setSearchInput,

  setAttendanceDate,
  changeDate,
  goToToday,

  markAttendance,

  editModal,
  editName,
  setEditName,
  saveEdit,
  closeModal,
}) {
  return (
    <div>
      <div className="container">
        <h1>Mark Attendance</h1>

        <div className="card">
          <label>Select Date:</label>

          <div className="date-controls">
            <button onClick={() => changeDate(-1)} className="btn-small">
              ◀ Previous
            </button>

            <input
              type="date"
              value={attendanceDate}
              onChange={(e) => setAttendanceDate(e.target.value)}
            />

            <button onClick={() => changeDate(1)} className="btn-small">
              Next ▶
            </button>

            <button onClick={goToToday} className="btn-secondary">
              Today
            </button>
          </div>
        </div>

        {/* STATS */}
        <div className="stats-bar">
          <div className="stat-box">
            <span>{stats.total}</span>
            <label>Total</label>
          </div>

          <div className="stat-box present">
            <span>{stats.present}</span>
            <label>Present</label>
          </div>

          <div className="stat-box absent">
            <span>{stats.absent}</span>
            <label>Absent</label>
          </div>
        </div>

        <div className="input-group">
          <input
            type="text"
            placeholder="Enter student name"
            value={studentName}
            onChange={(e) => setStudentName(e.target.value)}
          />

          <button onClick={addStudent} className="btn-primary">
            Add Student
          </button>
        </div>

        {/* SEARCH */}
        <div className="search-box">
          <input
            type="text"
            placeholder="Search students..."
            value={searchInput}
            onChange={(e) => setSearchInput(e.target.value)}
          />
        </div>

        {/* EMPTY MESSAGE */}
        {filteredAttendance.length === 0 && (
          <div className="empty-msg">
            No students found. Add your first student above!
          </div>
        )}

        {/* TABLE */}
        {filteredAttendance.length > 0 && (
          <table id="attendanceTable">
            <thead>
              <tr>
                <th>Roll No</th>
                <th>Name</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>
              {filteredAttendance.map((student) => {
                const status =
                  student.attendance[attendanceDate] || "Not Marked";

                let badgeClass = "pending";

                if (status === "Present") {
                  badgeClass = "present";
                }

                if (status === "Absent") {
                  badgeClass = "absent";
                }

                return (
                  <tr key={student.roll}>
                    <td>{student.roll}</td>

                    <td>{student.name}</td>

                    <td>
                      <span className={`badge ${badgeClass}`}>{status}</span>
                    </td>

                    <td className="actions">
                      <button
                        className="status-btn present"
                        onClick={() => markAttendance(student.roll, "Present")}
                      >
                        Present
                      </button>

                      <button
                        className="status-btn absent"
                        onClick={() => markAttendance(student.roll, "Absent")}
                      >
                        Absent
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        )}

        {/* EDIT MODAL */}
        {editModal && (
          <div className="modal">
            <div className="modal-content">
              <h3>Edit Student</h3>

              <input
                type="text"
                value={editName}
                onChange={(e) => setEditName(e.target.value)}
              />

              <div className="student-actions">
                <button onClick={saveEdit} className="btn-primary">
                  Save
                </button>

                <button onClick={closeModal} className="btn-danger">
                  Cancel
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
