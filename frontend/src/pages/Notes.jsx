import { useEffect, useState } from "react";
import api from "../api/axios.js";

const emptyForm = { title: "", content: "" };

const Notes = () => {
  const [notes, setNotes] = useState([]);
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);
  const [showForm, setShowForm] = useState(false);

  const fetchNotes = async () => {
    const { data } = await api.get("/notes");
    setNotes(data);
  };

  useEffect(() => {
    fetchNotes();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (editingId) {
      await api.put(`/notes/${editingId}`, form);
    } else {
      await api.post("/notes", form);
    }
    setForm(emptyForm);
    setEditingId(null);
    setShowForm(false);
    fetchNotes();
  };

  const handleEdit = (note) => {
    setForm({ title: note.title, content: note.content });
    setEditingId(note._id);
    setShowForm(true);
  };

  const handleDelete = async (id) => {
    await api.delete(`/notes/${id}`);
    fetchNotes();
  };

  const togglePin = async (note) => {
    await api.put(`/notes/${note._id}`, { pinned: !note.pinned });
    fetchNotes();
  };

  return (
    <div className="p-8 max-w-4xl mx-auto">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">Notes</h1>
          <p className="text-gray-500 text-sm">Capture ideas and quick thoughts</p>
        </div>
        <button
          onClick={() => {
            setShowForm(!showForm);
            setEditingId(null);
            setForm(emptyForm);
          }}
          className="bg-primary-500 hover:bg-primary-600 text-white text-sm font-medium px-4 py-2 rounded-lg transition"
        >
          {showForm ? "Cancel" : "+ New Note"}
        </button>
      </div>

      {showForm && (
        <form onSubmit={handleSubmit} className="bg-white rounded-2xl border border-gray-100 p-5 mb-6 shadow-sm space-y-3">
          <input
            type="text"
            placeholder="Note title"
            required
            value={form.title}
            onChange={(e) => setForm({ ...form, title: e.target.value })}
            className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
          />
          <textarea
            placeholder="Write something..."
            value={form.content}
            onChange={(e) => setForm({ ...form, content: e.target.value })}
            className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
            rows={4}
          />
          <button
            type="submit"
            className="bg-primary-500 hover:bg-primary-600 text-white text-sm font-medium px-4 py-2 rounded-lg transition"
          >
            {editingId ? "Update" : "Add Note"}
          </button>
        </form>
      )}

      <div className="grid md:grid-cols-2 gap-4">
        {notes.length === 0 ? (
          <p className="text-sm text-gray-400 col-span-2 text-center py-8">No notes found.</p>
        ) : (
          notes.map((note) => (
            <div key={note._id} className="bg-white rounded-xl border border-gray-100 p-4 shadow-sm">
              <div className="flex items-start justify-between">
                <h3 className="font-medium text-gray-800">{note.title}</h3>
                <button
                  onClick={() => togglePin(note)}
                  className={`text-xs font-medium ${note.pinned ? "text-amber-500" : "text-gray-300"}`}
                  title="Pin note"
                >
                  ★
                </button>
              </div>
              <p className="text-sm text-gray-500 mt-2 whitespace-pre-wrap">{note.content}</p>
              <div className="flex gap-3 mt-3">
                <button onClick={() => handleEdit(note)} className="text-xs text-gray-400 hover:text-primary-600">
                  Edit
                </button>
                <button onClick={() => handleDelete(note._id)} className="text-xs text-gray-400 hover:text-red-600">
                  Delete
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default Notes;
