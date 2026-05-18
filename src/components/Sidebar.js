import { Link } from "react-router-dom";

function Sidebar() {

  return (

    <div
      className="bg-dark text-white p-3"
      style={{
        width: "250px",
        height: "100vh"
      }}
    >

      <h3 className="mb-4">
        Asset System
      </h3>

      <ul className="list-unstyled">

        <li className="mb-3">
          <Link
            to="/dashboard"
            className="text-white text-decoration-none"
          >
            Dashboard
          </Link>
        </li>

        <li className="mb-3">
          <Link
            to="/assets"
            className="text-white text-decoration-none"
          >
            Assets
          </Link>
        </li>

        <li className="mb-3">
          <Link
            to="/inventory"
            className="text-white text-decoration-none"
          >
            Inventory
          </Link>
        </li>

        <li className="mb-3">
          <Link
            to="/tickets"
            className="text-white text-decoration-none"
          >
            Tickets
          </Link>
        </li>

        <li className="mb-3">
          <Link
            to="/profile"
            className="text-white text-decoration-none"
          >
            Profile
          </Link>
        </li>

      </ul>

    </div>

  );
}

export default Sidebar;