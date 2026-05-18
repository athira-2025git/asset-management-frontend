import Sidebar from "../components/Sidebar";

function Profile() {

  return (

    <div className="d-flex">

      <Sidebar />

      <div className="p-4 w-100">

        <h2 className="mb-4">
          Employee Profile
        </h2>

        <div className="card p-4 shadow">

          <div className="mb-3">

            <h5>Name</h5>

            <p>Athira S</p>

          </div>

          <div className="mb-3">

            <h5>Email</h5>

            <p>athira@gmail.com</p>

          </div>

          <div className="mb-3">

            <h5>Role</h5>

            <p>Software Developer</p>

          </div>

          <div className="mb-3">

            <h5>Department</h5>

            <p>IT Department</p>

          </div>

        </div>

      </div>

    </div>

  );
}

export default Profile;