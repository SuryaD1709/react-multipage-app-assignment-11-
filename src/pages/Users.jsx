import { Link } from "react-router-dom";
import users from "../data/users";

function Users() {
  return (
    <div className="container">
      <h1>Users List</h1>
      <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Saepe, iste?</p>

      {users.map((user) => (
        <div key={user.id} className="user-card">
          <h3>{user.name}</h3>
          <p>{user.email}</p>

          <Link to={`/users/${user.id}`}>
            <button>View Details</button>
          </Link>
        </div>
      ))}
    </div>
  );
}

export default Users;