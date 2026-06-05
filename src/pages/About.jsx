import { Link } from "react-router-dom";

function About() {
  return (
    <div className="container">
      <h1>About Page</h1>

      <p>
        Lorem ipsum dolor sit amet consectetur adipisicing elit. Facere illum, quia in nihil quaerat placeat?.
      </p>

      <Link to="/">
        <button>Back To Home</button>
      </Link>
    </div>
  );
}

export default About;