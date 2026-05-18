import Sidebar from "../components/Sidebar";
import assets from "../data/mockAssets";

function Assets() {

  return (

    <div className="d-flex">

      <Sidebar />

      <div className="p-4 w-100">

        <div className="d-flex justify-content-between mb-4">

          <h2>Assets List</h2>

          <button className="btn btn-primary">
            Add Asset
          </button>

        </div>

        <div className="table-responsive">

          <table className="table table-bordered table-hover">

            <thead className="table-dark">

              <tr>
                <th>ID</th>
                <th>Name</th>
                <th>Type</th>
                <th>Status</th>
              </tr>

            </thead>

            <tbody>

              {assets.map((item) => (

                <tr key={item.id}>

                  <td>{item.id}</td>
                  <td>{item.name}</td>
                  <td>{item.type}</td>
                  <td>{item.status}</td>

                </tr>

              ))}

            </tbody>

          </table>

        </div>

      </div>

    </div>

  );
}

export default Assets;