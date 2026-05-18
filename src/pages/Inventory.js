import Sidebar from "../components/Sidebar";
import inventory from "../data/mockInventory";

function Inventory() {

  return (

    <div className="d-flex">

      <Sidebar />

      <div className="p-4 w-100">

        <div className="d-flex justify-content-between mb-4">

          <h2>Inventory</h2>

          <button className="btn btn-success">
            Add Item
          </button>

        </div>

        <table className="table table-bordered table-hover">

          <thead className="table-dark">

            <tr>
              <th>ID</th>
              <th>Item</th>
              <th>Quantity</th>
            </tr>

          </thead>

          <tbody>

            {inventory.map((item) => (

              <tr key={item.id}>

                <td>{item.id}</td>
                <td>{item.item}</td>
                <td>{item.quantity}</td>

              </tr>

            ))}

          </tbody>

        </table>

      </div>

    </div>

  );
}

export default Inventory;