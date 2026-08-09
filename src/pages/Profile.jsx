import Sidebar from "../components/Sidebar";

function Profile() {
  return (
    <div style={{ display: "flex", background: "#f4f7fc", minHeight: "100vh" }}>
      <Sidebar />

      <div style={{ flex: 1, padding: "40px" }}>
        <h1>Admin Profile</h1>

        <div
          style={{
            background: "white",
            width: "400px",
            padding: "30px",
            marginTop: "30px",
            borderRadius: "10px",
            boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
          }}
        >
          <p><strong>Name:</strong> Admin</p>
          <p><strong>Email:</strong> admin@internportal.com</p>
          <p><strong>Role:</strong> HR Administrator</p>
          <p><strong>Department:</strong> Human Resources</p>
          <p><strong>Phone:</strong> +91 9876543210</p>
        </div>
      </div>
    </div>
  );
}

export default Profile;