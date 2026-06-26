import { useEffect, useState } from "react";
import "./adminUsers.css";
import api from "../api/axios";

function AdminUsers() {
  const [users, setUsers] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [search, setSearch] = useState("");
  const usersPerPage = 5;
  useEffect(() => {
    fetchUsers();
  }, []);

const fetchUsers = async () => {
  const res = await api.get("/users");
  setUsers(res.data);
};

 const deleteUser = async (id) => {
  await api.delete(`/users/${id}`);
  fetchUsers();
};
const toggleBlock = async (user) => {
  try {
    const currentStatus = user.status || "active";
    const newStatus = currentStatus === "blocked" ? "active" : "blocked";

    await api.patch(`/users/${user._id}`, {
      status: newStatus,
    });

    fetchUsers();
  } catch (error) {
    console.error(error);
  }
};

  const filteredUsers = users.filter(
    (user) =>
      user.name?.toLowerCase().includes(search.toLowerCase()) ||
      user.email?.toLowerCase().includes(search.toLowerCase()),
  );
  const totalPages = Math.ceil(filteredUsers.length / usersPerPage);
  const indexOfLastUser = currentPage * usersPerPage;
  const indexOfFirstUser = indexOfLastUser - usersPerPage;
  const currentUsers = filteredUsers.slice(indexOfFirstUser, indexOfLastUser);

  return (
    <div className="admin-users">
      <h2>All Users</h2>
      <div className="users-top">
        <input
          type="text"
          placeholder="Search by name or email"
          value={search}
          onChange={(e) => {
            setSearch(e.target.value);
            setCurrentPage(1);
          }}
          className="users-search"
        />
      </div>

      <table>
        <thead>
          <tr>
            <th>Name</th>
            <th>Email</th>
            <th>Role</th>
            <th>Status</th>
            <th>Action</th>
            <th></th>
          </tr>
        </thead>

        <tbody>
          {currentUsers.map((user) => (
            <tr key={user._id}>
              <td>{user.name}</td>
              <td>{user.email}</td>
              <td>{user.role || "user"}</td>
              <td>
                {(user.status || "active") === "blocked" ? (
                  <span className="blocked">Blocked</span>
                ) : (
                  <span className="active">Active</span>
                )}
              </td>

              <td className="actions-buttons">
                <button onClick={() => deleteUser(user._id)}>Delete</button>
              </td>
              <td>
                <button onClick={() => toggleBlock(user)}>
                  {user.status === "blocked" ? "Unblock" : "Block"}
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      <div className="pagination">
        <button
          onClick={() => setCurrentPage(currentPage - 1)}
          disabled={currentPage === 1}
        >
          Previous
        </button>

        <span>
          Page {currentPage} of {totalPages}
        </span>

        <button
          onClick={() => setCurrentPage(currentPage + 1)}
          disabled={currentPage === totalPages}
        >
          Next
        </button>
      </div>
    </div>
  );
}

export default AdminUsers;
