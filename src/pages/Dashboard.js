import Sidebar from "../components/Sidebar";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer
} from "recharts";

const data = [

  {
    name: "Assets",
    total: 40
  },

  {
    name: "Inventory",
    total: 25
  },

  {
    name: "Tickets",
    total: 10
  }

];

function Dashboard() {

  return (

    <div className="d-flex">

      <Sidebar />

      <div className="p-4 w-100">

        <h2 className="mb-4">
          Dashboard
        </h2>

        <div className="row mb-5">

          <div className="col-md-4">

            <div className="card p-4 shadow">

              <h5>Total Assets</h5>

              <h2>40</h2>

            </div>

          </div>

          <div className="col-md-4">

            <div className="card p-4 shadow">

              <h5>Inventory Items</h5>

              <h2>25</h2>

            </div>

          </div>

          <div className="col-md-4">

            <div className="card p-4 shadow">

              <h5>Open Tickets</h5>

              <h2>10</h2>

            </div>

          </div>

        </div>

        <div className="card p-4 shadow">

          <h4 className="mb-4">
            System Overview
          </h4>

          <ResponsiveContainer width="100%" height={300}>

            <BarChart data={data}>

              <XAxis dataKey="name" />

              <YAxis />

              <Tooltip />

              <Bar
                dataKey="total"
                fill="#0d6efd"
              />

            </BarChart>

          </ResponsiveContainer>

        </div>

      </div>

    </div>

  );
}

export default Dashboard;