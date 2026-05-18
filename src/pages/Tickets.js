import Sidebar from "../components/Sidebar";

function Tickets() {

  return (

    <div className="d-flex">

      <Sidebar />

      <div className="p-4 w-100">

        <h2 className="mb-4">
          Create Support Ticket
        </h2>

        <div className="card p-4 shadow">

          <div className="mb-3">

            <label className="form-label">
              Ticket Title
            </label>

            <input
              type="text"
              className="form-control"
              placeholder="Enter Ticket Title"
            />

          </div>

          <div className="mb-3">

            <label className="form-label">
              Description
            </label>

            <textarea
              className="form-control"
              rows="4"
              placeholder="Enter Description"
            ></textarea>

          </div>

          <div className="mb-3">

            <label className="form-label">
              Priority
            </label>

            <select className="form-select">

              <option>Low</option>
              <option>Medium</option>
              <option>High</option>

            </select>

          </div>

          <button className="btn btn-danger">
            Submit Ticket
          </button>

        </div>

      </div>

    </div>

  );
}

export default Tickets;