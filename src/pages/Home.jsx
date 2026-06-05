import { Link } from "react-router-dom";

function Home() {
  return (
    <div className="container">
      <h1>Welcome to User Management App</h1>

      <p>
        .
      </p>

      <Link to="/about">
        <button>About</button>
      </Link>

      <Link to="/users">
        <button>Users</button>
      </Link>
    </div>
  );
}

export default Home;