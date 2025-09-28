import React, { useState } from "react";
import "./ManageUsers.css";

const dummyUsers = [
  { id: 1, name: "Nishika", email: "nishika@example.com", role: "Student" },
  { id: 2, name: "Sherin", email: "sherinj@example.com", role: "Teacher" },
  { id: 3, name: "Shefin", email: "shef@example.com", role: "Admin" },
];

function ManageUsers() {
  const [users, setUsers] = useState(dummyUsers);
  const [search, setSearch] = useState("");

  const filteredUsers = users.filter(
    (user) =>
      user.name.toLowerCase().includes(search.toLowerCase()) ||
      user.email.toLowerCase().includes(search.toLowerCase()) ||
      user.role.toLowerCase().includes(search.toLowerCase())
  );

  const handleDelete = (id) => {
    setUsers(users.filter((user) => user.id !== id));
  };

  return (
    <div className="manage-users-container">
      <h2>👥 Manage Users</h2>

      <input
        type="text"
        className="search-bar"
        placeholder="Search by name, email, or role..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <table className="user-table">
        <thead>
          <tr>
            <th>👤 Name</th>
            <th>📧 Email</th>
            <th>🎓 Role</th>
            <th>❌ Action</th>
          </tr>
        </thead>
        <tbody>
          {filteredUsers.length === 0 ? (
            <tr>
              <td colSpan="4">No users found.</td>
            </tr>
          ) : (
            filteredUsers.map((user) => (
              <tr key={user.id}>
                <td>{user.name}</td>
                <td>{user.email}</td>
                <td>{user.role}</td>
                <td>
                  <button onClick={() => handleDelete(user.id)} className="delete-btn">
                    Delete
                  </button>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}

export default ManageUsers;
