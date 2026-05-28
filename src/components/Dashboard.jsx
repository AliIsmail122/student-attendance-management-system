export default function Dashboard({
  todayRate,
  stats,
  topStudents,
  recentActivities,
}) {
  return (
    <div className="container">
      <h1>Dashboard</h1>

      <div className="dashboard-cards">
        <div className="info-card">
          <h3>Today's Status</h3>

          <div className="big-number">{todayRate}%</div>

          <p>Attendance Rate</p>

          <div className="progress-bar">
            <div className="progress-fill" style={{ width: `${todayRate}%` }} />
          </div>
        </div>

        {/* QUICK STATS */}
        <div className="info-card">
          <h3>Quick Stats</h3>

          <ul className="stats-list">
            <li>
              Total Students: <strong>{stats.total}</strong>
            </li>

            <li>
              Present Today:{" "}
              <strong className="text-present">{stats.present}</strong>
            </li>

            <li>
              Absent Today:{" "}
              <strong className="text-absent">{stats.absent}</strong>
            </li>

            <li>
              Not Marked: <strong>{stats.pending}</strong>
            </li>
          </ul>
        </div>

        <div className="info-card wide">
          <h3>Top Students (Best Attendance)</h3>

          {topStudents.length === 0 ? (
            <p className="empty-text">
              No attendance data yet. Start marking attendance!
            </p>
          ) : (
            topStudents.map((s, i) => (
              <div key={s.roll} className="top-item">
                <span>
                  #{i + 1} {s.name}
                </span>

                <span>
                  {s.rate}% ({s.present} days of {s.days})
                </span>
              </div>
            ))
          )}
        </div>

        {/* RECENT ACTIVITY */}
        <div className="info-card wide">
          <h3>Recent Activity</h3>

          {recentActivities.length === 0 ? (
            <p className="empty-text">No recent activity</p>
          ) : (
            <ul className="activity-list">
              {recentActivities.map((a, i) => (
                <li key={i}>
                  <strong>{a.name}</strong> was marked{" "}
                  <span
                    className={
                      a.status === "Present" ? "text-present" : "text-absent"
                    }
                  >
                    {a.status}
                  </span>{" "}
                  on {a.date}
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}
