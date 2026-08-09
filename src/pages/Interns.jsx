import { useState, useEffect } from "react";
import Sidebar from "../components/Sidebar";

function Interns() {
  const [interns, setInterns] = useState(() => {
    const savedInterns = localStorage.getItem("interns");
    return savedInterns
      ? JSON.parse(savedInterns)
      : [
          { id: 1, name: "Rahul", department: "CSE" },
          { id: 2, name: "Priya", department: "IT" },
        ];
  });

  const [name, setName] = useState("");
  const [department, setDepartment] = useState("");
  const [search, setSearch] = useState("");
  const [editId, setEditId] = useState(null);

  useEffect(() => {
    localStorage.setItem("interns", JSON.stringify(interns));
  }, [interns]);

  const handleSubmit = () => {
    if (!name.trim() || !department.trim()) {
      alert("Please fill all fields");
      return;
    }

    if (editId) {
      const updated = interns.map((intern) =>
        intern.id === editId
          ? { ...intern, name, department }
          : intern
      );

      setInterns(updated);
      setEditId(null);
    } else {
      const newIntern = {
        id: Date.now(),
        name,
        department,
      };

      setInterns([...interns, newIntern]);
    }

    setName("");
    setDepartment("");
  };

  const deleteIntern = (id) => {
    setInterns(interns.filter((intern) => intern.id !== id));
  };

  const editIntern = (intern) => {
    setName(intern.name);
    setDepartment(intern.department);
    setEditId(intern.id);
  };

  const filteredInterns = interns.filter((intern) =>
    intern.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div
      style={{
        display: "flex",
        minHeight: "100vh",
        background: "#f4f7fc",
      }}
    >
      <Sidebar />

      <div style={{ flex: 1, padding: "30px" }}>
        <h1 style={{ color: "#2563eb" }}>Manage Interns</h1>

        <div
          style={{
            background: "white",
            padding: "20px",
            borderRadius: "10px",
            marginTop: "20px",
            marginBottom: "25px",
            boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
          }}
        >
          <h3>{editId ? "Update Intern" : "Add New Intern"}</h3>

          <div
            style={{
              display: "flex",
              gap: "10px",
              flexWrap: "wrap",
              marginTop: "15px",
            }}
          >
            <input
              type="text"
              placeholder="Intern Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              style={{
                padding: "10px",
                width: "220px",
              }}
            />

            <input
              type="text"
              placeholder="Department"
              value={department}
              onChange={(e) => setDepartment(e.target.value)}
              style={{
                padding: "10px",
                width: "220px",
              }}
            />

            <button
              onClick={handleSubmit}
              style={{
                background: "#2563eb",
                color: "white",
                border: "none",
                padding: "10px 20px",
                borderRadius: "5px",
                cursor: "pointer",
              }}
            >
              {editId ? "Update Intern" : "Add Intern"}
            </button>
          </div>
        </div>

        <input
          type="text"
          placeholder="🔍 Search Intern..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={{
            width: "300px",
            padding: "10px",
            marginBottom: "20px",
            borderRadius: "5px",
            border: "1px solid #ccc",
          }}
        />

        <table
          style={{
            width: "100%",
            borderCollapse: "collapse",
            background: "white",
          }}
        >
          <thead style={{ background: "#2563eb", color: "white" }}>
            <tr>
              <th style={{ padding: "12px" }}>Name</th>
              <th>Department</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {filteredInterns.map((intern) => (
              <tr key={intern.id}>
                <td
                  style={{
                    padding: "12px",
                    borderBottom: "1px solid #ddd",
                  }}
                >
                  {intern.name}
                </td>

                <td
                  style={{
                    borderBottom: "1px solid #ddd",
                    textAlign: "center",
                  }}
                >
                  {intern.department}
                </td>

                <td
                  style={{
                    borderBottom: "1px solid #ddd",
                    textAlign: "center",
                  }}
                >
                  <button
                    onClick={() => editIntern(intern)}
                    style={{
                      background: "#f59e0b",
                      color: "white",
                      border: "none",
                      padding: "8px 15px",
                      marginRight: "10px",
                      borderRadius: "5px",
                      cursor: "pointer",
                    }}
                  >
                    Edit
                  </button>

                  <button
                    onClick={() => deleteIntern(intern.id)}
                    style={{
                      background: "#dc2626",
                      color: "white",
                      border: "none",
                      padding: "8px 15px",
                      borderRadius: "5px",
                      cursor: "pointer",
                    }}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}

            {filteredInterns.length === 0 && (
              <tr>
                <td
                  colSpan="3"
                  style={{
                    textAlign: "center",
                    padding: "20px",
                  }}
                >
                  No interns found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default Interns;