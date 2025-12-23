import { useEffect, useState } from "react";
import axios from "axios";
import "./App.css";

function App() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [age, setAge] = useState("");
  const [users, setUsers] = useState([]);
  const [editId, setEditId] = useState(null);

  const fetchUsers = () => {
    axios
      .get("http://localhost:3000/users")
      .then((res) => setUsers(res.data))
      .catch((err) => console.log(err));
  };

  useEffect(() => {
    fetchUsers();
  }, []);
  const submitUser = () => {
    if (!name || !email || !age) {
      alert("Please fill all fields");
      return;
    }

    if (editId) {
      axios
        .put(`http://localhost:3000/update/${editId}`, { name, email, age })
        .then(() => {
          setEditId(null);
          clearForm();
          fetchUsers();
        })
        .catch((err) => console.log(err));
    } else {
  
      axios
        .post("http://localhost:3000/create", { name, email, age })
        .then(() => {
          clearForm();
          fetchUsers();
        })
        .catch((err) => console.log(err));
    }
  };

  const editUser = (user) => {
    setEditId(user._id);
    setName(user.name);
    setEmail(user.email);
    setAge(user.age);
  };
  const deleteUser = (id) => {
    if (window.confirm("Are you sure you want to delete this user?")) {
      axios
        .delete(`http://localhost:3000/delete/${id}`)
        .then(() => fetchUsers())
        .catch((err) => console.log(err));
    }
  };
  const clearForm = () => {
    setName("");
    setEmail("");
    setAge("");
  };

  return (
    <div className="container">
      <h2>React + MongoDB CRUD</h2>

      <input
        placeholder="Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
      <input
        placeholder="Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />
      <input
        placeholder="Age"
        value={age}
        onChange={(e) => setAge(e.target.value)}
      />

      <button className="add-btn" onClick={submitUser}>
        {editId ? "Update User" : "Add User"}
      </button>

      {users.map((user) => (
        <div className="user-card" key={user._id}>
          <div className="user-info">
            <p>
              <b>Name:</b> {user.name}
            </p>
            <p>
              <b>Email:</b> {user.email}
            </p>
            <p>
              <b>Age:</b> {user.age}
            </p>
          </div>

          <div className="btn-row">
            <button className="edit-btn" onClick={() => editUser(user)}>
              Edit
            </button>
            <button className="delete-btn" onClick={() => deleteUser(user._id)}>
              Delete
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}

export default App;
