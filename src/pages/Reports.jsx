import Sidebar from "../components/Sidebar";

function Reports() {
  const reports = [
    {
      intern: "Rahul",
      date: "30-06-2026",
      report: "Completed Login Module",
    },
    {
      intern: "Priya",
      date: "30-06-2026",
      report: "Designed Dashboard UI",
    },
    {
      intern: "Arun",
      date: "30-06-2026",
      report: "Worked on Attendance Page",
    },
  ];

  return (
    <div style={{ display: "flex", background: "#f4f7fc", minHeight: "100vh" }}>
      <Sidebar />

      <div style={{ flex: 1, padding: "30px" }}>
        <h1>Daily Reports</h1>

        <table
          style={{
            width: "100%",
            background: "white",
            borderCollapse: "collapse",
            marginTop: "20px",
          }}
        >
          <thead style={{ background: "#2563eb", color: "white" }}>
            <tr>
              <th style={{ padding: "12px" }}>Intern</th>
              <th>Date</th>
              <th>Report</th>
            </tr>
          </thead>

          <tbody>
            {reports.map((item, index) => (
              <tr key={index}>
                <td style={{ padding: "12px", borderBottom: "1px solid #ddd" }}>
                  {item.intern}
                </td>
                <td style={{ borderBottom: "1px solid #ddd" }}>
                  {item.date}
                </td>
                <td style={{ borderBottom: "1px solid #ddd" }}>
                  {item.report}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default Reports;