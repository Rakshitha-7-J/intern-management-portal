import Sidebar from "../components/Sidebar";

function Tasks() {
  const tasks = [
    {
      intern: "Rahul",
      task: "Build Login Page",
      status: "Completed",
    },
    {
      intern: "Priya",
      task: "Dashboard UI",
      status: "Pending",
    },
    {
      intern: "Arun",
      task: "Attendance Module",
      status: "In Progress",
    },
  ];

  return (
    <div style={{ display: "flex", background: "#f4f7fc", minHeight: "100vh" }}>
      <Sidebar />

      <div style={{ flex: 1, padding: "30px" }}>
        <h1>Task Management</h1>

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
              <th>Task</th>
              <th>Status</th>
            </tr>
          </thead>

          <tbody>
            {tasks.map((task, index) => (
              <tr key={index}>
                <td style={{ padding: "12px", borderBottom: "1px solid #ddd" }}>
                  {task.intern}
                </td>
                <td style={{ borderBottom: "1px solid #ddd" }}>
                  {task.task}
                </td>
                <td style={{ borderBottom: "1px solid #ddd" }}>
                  {task.status}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default Tasks;