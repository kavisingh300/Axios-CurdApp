import axios from "axios";
import { useEffect, useState } from "react";

function CurdApp() {
  const API = "https://6a51ef4e78ecba6073e24d1f.mockapi.io/users";

  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [search, setSearch] = useState("");

  const [formDetails, setFormDetails] = useState({
    name: "",
    age: "",
  });

  const [editId, setEditId] = useState(null);

  // ---------------- GET ----------------
  const fetchData = async () => {
    setLoading(true);

    try {
      const response = await axios.get(API);
      setUsers(response.data);
    } catch (error) {
      console.log(error);
    }

    setLoading(false);
  };

  useEffect(() => {
    fetchData();
  }, []);

  // ---------------- Handle Input ----------------
  const handleOnChange = (e) => {
    const { name, value } = e.target;

    setFormDetails((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // ---------------- POST ----------------
  const postData = async () => {
    if (!formDetails.name || !formDetails.age) {
      return alert("Please fill all fields");
    }

    await axios.post(API, formDetails);

    setFormDetails({
      name: "",
      age: "",
    });

    fetchData();
  };

  // ---------------- EDIT ----------------
  const handleEdit = (user) => {
    setEditId(user.id);

    setFormDetails({
      name: user.name,
      age: user.age,
    });

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  // ---------------- UPDATE ----------------
  const updateData = async () => {
    await axios.put(`${API}/${editId}`, formDetails);

    setEditId(null);

    setFormDetails({
      name: "",
      age: "",
    });

    fetchData();
  };

  // ---------------- DELETE ----------------
  const deleteUser = async (id) => {
    const confirmDelete = window.confirm(
      "Do you want to delete this user?"
    );

    if (!confirmDelete) return;

    await axios.delete(`${API}/${id}`);

    fetchData();
  };

  // ---------------- Search ----------------
  const filteredUsers = users.filter((user) =>
    user.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-slate-100 py-10">
      <div className="max-w-5xl mx-auto bg-white shadow-2xl rounded-2xl p-8">

        <h1 className="text-4xl font-bold text-center text-blue-600 mb-8">
          Axios CRUD App
        </h1>

        {/* FORM */}
        <div className="grid md:grid-cols-2 gap-5">

          <input
            type="text"
            name="name"
            placeholder="Enter Name"
            value={formDetails.name}
            onChange={handleOnChange}
            className="border-2 border-gray-300 rounded-lg p-3 outline-none focus:border-blue-500"
          />

          <input
            type="number"
            name="age"
            placeholder="Enter Age"
            value={formDetails.age}
            onChange={handleOnChange}
            className="border-2 border-gray-300 rounded-lg p-3 outline-none focus:border-blue-500"
          />

        </div>

        {/* Buttons */}
        <div className="flex gap-4 mt-6">

          <button
            onClick={fetchData}
            className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg transition"
          >
            Fetch Data
          </button>

          <button
            onClick={editId ? updateData : postData}
            className={`px-6 py-3 rounded-lg text-white transition ${
              editId
                ? "bg-yellow-500 hover:bg-yellow-600"
                : "bg-green-600 hover:bg-green-700"
            }`}
          >
            {editId ? "Update User" : "Add User"}
          </button>

        </div>

        {/* Search */}
        <input
          type="text"
          placeholder="🔍 Search user..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full mt-8 border-2 border-gray-300 rounded-lg p-3 outline-none focus:border-blue-500"
        />

        {/* Loading */}
        {loading && (
          <h2 className="text-center text-2xl mt-6 text-blue-600 font-bold">
            Loading...
          </h2>
        )}

        {/* User List */}
        <div className="mt-8 space-y-5">

          {filteredUsers.length === 0 && !loading && (
            <div className="text-center text-gray-500 text-lg">
              No Users Found
            </div>
          )}

          {filteredUsers.map((user) => (
            <div
              key={user.id}
              className="bg-gray-50 border rounded-xl shadow-md p-5 flex flex-col md:flex-row justify-between items-center hover:shadow-xl transition"
            >

              <div>
                <h2 className="text-2xl font-bold text-gray-800">
                  👤 {user.name}
                </h2>

                <p className="text-gray-600 mt-1">
                  Age : {user.age}
                </p>
              </div>

              <div className="flex gap-3 mt-5 md:mt-0">

                <button
                  onClick={() => handleEdit(user)}
                  className="bg-yellow-500 hover:bg-yellow-600 text-white px-5 py-2 rounded-lg"
                >
                  Edit
                </button>

                <button
                  onClick={() => deleteUser(user.id)}
                  className="bg-red-600 hover:bg-red-700 text-white px-5 py-2 rounded-lg"
                >
                  Delete
                </button>

              </div>

            </div>
          ))}

        </div>

      </div>
    </div>
  );
}

export default CurdApp;