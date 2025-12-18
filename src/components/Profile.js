import { useState } from "react";

function Profile() {
  const storedUser = JSON.parse(localStorage.getItem("user"));
  const [user, setUser] = useState(storedUser);

  if (!user) return <h4>Please login</h4>;

  const updateProfile = () => {
    localStorage.setItem("user", JSON.stringify(user));
    alert("Profile updated");
  };

  return (
    <div className="col-md-6 mx-auto">
      <h3>Profile</h3>
      <input className="form-control mb-2"
        value={user.name}
        onChange={(e) => setUser({ ...user, name: e.target.value })} />
      <input className="form-control mb-2"
        value={user.email}
        onChange={(e) => setUser({ ...user, email: e.target.value })} />
      <button className="btn btn-warning w-100" onClick={updateProfile}>
        Update
      </button>
    </div>
  );
}

export default Profile;
