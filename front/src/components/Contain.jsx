import { useEffect, useState } from "react";

export default function Contain() {
  const [characters, setCharacters] = useState([]);
  const [form, setForm] = useState({ name: "", realName: "", universe: "" });
  const [editingId, setEditingId] = useState(null);

  useEffect(() => {
    fetch("http://localhost:3000/characters")
      .then((res) => res.json())
      .then((data) => setCharacters(data))
      .catch((err) => console.error("Error:", err));
  }, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (editingId) {
      fetch(`http://localhost:3000/characters/${editingId}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      })
        .then((res) => res.json())
        .then((updated) => {
          setCharacters(
            characters.map((c) => (c.id === editingId ? updated : c))
          );
          setForm({ name: "", realName: "", universe: "" });
          setEditingId(null);
        });
    } else {
      fetch("http://localhost:3000/characters", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      })
        .then((res) => res.json())
        .then((newChar) => {
          setCharacters([...characters, newChar]);
          setForm({ name: "", realName: "", universe: "" });
        });
    }
  };

  const handleDelete = (id) => {
    const confirmDelete = window.confirm(
      "Do you really want to delete this character ?"
    );
    if (!confirmDelete) return;

    fetch(`http://localhost:3000/characters/${id}`, {
      method: "DELETE",
    }).then(() => setCharacters(characters.filter((c) => c.id !== id)));
  };

  const handleEdit = (char) => {
    setForm({
      name: char.name,
      realName: char.realName,
      universe: char.universe,
    });
    setEditingId(char.id);
  };

  return (
    <div className="bg-[url('/bgBody.jpg')] bg-center bg-cover bg-no-repeat min-h-screen">
      <div className="max-w-5xl mx-auto bg-[#f8f8f8]">
        <h1 className="text-4xl text-amber-50 font-bold mb-4 text-center bg-amber-900 p-4 shadow-2xl shadow-[#e0e0e0]">
          MARVEL characters
        </h1>

        <div className="p-6">
          <form
            onSubmit={handleSubmit}
            className="mb-6 grid grid-cols-1 sm:grid-cols-4 gap-3"
          >
            <input
              type="text"
              name="name"
              placeholder="Name"
              value={form.name}
              onChange={handleChange}
              className="border p-2 rounded outline-none"
              required
            />
            <input
              type="text"
              name="realName"
              placeholder="Real Name"
              value={form.realName}
              onChange={handleChange}
              className="border p-2 rounded outline-none"
              required
            />
            <input
              type="text"
              name="universe"
              placeholder="Universe"
              value={form.universe}
              onChange={handleChange}
              className="border p-2 rounded outline-none"
              required
            />
            <button
              type="submit"
              className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 transition cursor-pointer"
            >
              {editingId ? "Update" : "Add"}
            </button>
          </form>

          <table className="w-full border-collapse border">
            <thead>
              <tr className="bg-gray-200">
                <th className="border px-3 py-2">ID</th>
                <th className="border px-3 py-2">Name</th>
                <th className="border px-3 py-2">Real Name</th>
                <th className="border px-3 py-2">Universe</th>
                <th className="border px-3 py-2">Actions</th>
              </tr>
            </thead>
            <tbody>
              {characters.map((char) => (
                <tr key={char.id} className="">
                  <td className="border px-3 py-2">{char.id}</td>
                  <td className="border px-3 py-2">{char.name}</td>
                  <td className="border px-3 py-2">{char.realName}</td>
                  <td className="border px-3 py-2">{char.universe}</td>
                  <td className="border px-3 py-2 space-x-2">
                    <button
                      onClick={() => handleEdit(char)}
                      className="bg-yellow-500 text-white px-3 py-1 rounded hover:bg-yellow-600 transition cursor-pointer"
                    >
                      Update
                    </button>
                    <button
                      onClick={() => handleDelete(char.id)}
                      className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600 transition cursor-pointer"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
