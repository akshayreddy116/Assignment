import { useNavigate } from "react-router-dom";
import "./UserTable.css";

export default function UserTable({ users, handleSort, sortField, sortOrder }) {
  const navigate = useNavigate();

  return (
    <>
      <div className="table-header">
        <span onClick={() => handleSort("name")}>
          USER {sortField === "name" ? (sortOrder === "asc" ? "▲" : "▼") : ""}
        </span>

        <span>EMAIL</span>
        <span>PHONE</span>

        <span onClick={() => handleSort("company")}>
          COMPANY {sortField === "company" ? (sortOrder === "asc" ? "▲" : "▼") : ""}
        </span>
      </div>

      <div className="list">
        {users.length === 0 ? (
          <div className="empty">🔍 No users found</div>
        ) : (
          users.map((user) => (
            <div
              key={user.id}
              className="row"
              onClick={() => navigate(`/user/${user.id}`)}
            >
              <div>
                <p className="name">{user.name}</p>
                <span className="username">@{user.username}</span>
              </div>

              <div className="email">📧 {user.email}</div>
              <div>{user.phone}</div>

              <div className="company">🏢 {user.company.name}</div>
            </div>
          ))
        )}
      </div>
    </>
  );
}