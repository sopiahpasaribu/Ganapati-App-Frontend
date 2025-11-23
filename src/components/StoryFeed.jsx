import React, { useState, useEffect } from "react";
import { Plus, Pencil, Trash2, X } from "lucide-react";
import API from "../api";

export default function StoryFeed({
  stories,
  setStories,
  storyImage,
  setStoryImage,
  storyCaption,
  setStoryCaption,
}) {
  const [showForm, setShowForm] = useState(false);
  const [previewStory, setPreviewStory] = useState(null);
  const [editId, setEditId] = useState(null);

  const currentUser = localStorage.getItem("username");

  async function loadStories() {
    try {
      const allStories = await API.getStoriesFeed();
      const now = new Date();
      const filtered = allStories.filter(
        (s) => now - new Date(s.createdat) < 24 * 60 * 60 * 1000
      );

      setStories(filtered);
    } catch (err) {
      console.error("Gagal load stories:", err);
    }
  }

  useEffect(() => {
    loadStories();
  }, []);

  async function handleSubmit(e) {
    e.preventDefault();

    try {
      if (editId) {
        await API.updateStory(editId, {
          image_url: storyImage,
          caption: storyCaption,
        });

        setStories((prev) =>
          prev.map((s) =>
            s.id === editId ? { ...s, image_url: storyImage, caption: storyCaption } : s
          )
        );
      } else {
        await API.createStory(storyImage, storyCaption);
        await loadStories();
      }

      setEditId(null);
      setShowForm(false);
      setStoryImage("");
      setStoryCaption("");
    } catch (err) {
      console.error("Gagal submit story:", err);
    }
  }

  async function handleDelete(id) {
    if (!confirm("Yakin ingin menghapus story ini?")) return;

    try {
      await API.deleteStory(id);
      setStories((prev) => prev.filter((s) => s.id !== id));
      setPreviewStory(null);
    } catch (err) {
      console.error("Gagal hapus:", err);
    }
  }

  return (
    <div className="bg-white border border-gray-200 rounded-2xl p-5 mb-6 shadow-sm overflow-x-auto scrollbar-hide">
      <div className="flex flex-nowrap space-x-5 items-start">

        <div
          onClick={() => {
            setEditId(null);
            setStoryImage("");
            setStoryCaption("");
            setShowForm(true);
          }}
          className="cursor-pointer hover:scale-105 transition-transform"
        >
          <div className="w-20 h-20 rounded-full border-4 border-dashed border-pink-400 bg-pink-50 flex items-center justify-center shadow-md">
            <Plus size={32} className="text-pink-600" />
          </div>
          <p className="text-xs text-center text-gray-600 mt-2">Tambah</p>
        </div>

        {stories.length > 0 ? (
          stories.map((s) => (
            <div
              key={s.id}
              className="relative cursor-pointer hover:scale-105 transition w-24"
              onClick={() => setPreviewStory(s)}
            >
              <div
                className={`w-20 h-20 rounded-full overflow-hidden border-4 mx-auto ${
                  s.username === currentUser ? "border-purple-500" : "border-pink-500"
                } shadow`}
              >
                <img
                  src={s.image_url}
                  alt={s.caption}
                  className="w-full h-full object-cover"
                  onError={(e) => (e.target.style.display = "none")}
                />
              </div>

              <p className="text-xs text-center mt-1 font-semibold truncate w-full">
                {s.username}
              </p>
            </div>
          ))
        ) : (
          <p className="text-sm text-gray-500 italic">Belum ada story.</p>
        )}
      </div>

      {showForm && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white rounded-2xl p-6 w-80 shadow-lg relative">
            <button
              onClick={() => setShowForm(false)}
              className="absolute top-3 right-3 text-gray-500 hover:text-gray-700"
            >
              <X size={20} />
            </button>

            <h2 className="font-semibold text-center mb-4">
              {editId ? "Edit Story" : "Tambah Story"}
            </h2>

            <form onSubmit={handleSubmit} className="space-y-3">
              <input
                type="text"
                placeholder="URL Gambar"
                value={storyImage}
                onChange={(e) => setStoryImage(e.target.value)}
                className="w-full border p-2 rounded-lg text-sm"
                required
              />

              <input
                type="text"
                placeholder="Caption"
                value={storyCaption}
                onChange={(e) => setStoryCaption(e.target.value)}
                className="w-full border p-2 rounded-lg text-sm"
              />

              <button
                type="submit"
                className="w-full bg-gradient-to-r from-pink-500 to-purple-600 text-white py-2 rounded-lg"
              >
                {editId ? "Simpan Perubahan" : "Tambah Story"}
              </button>
            </form>
          </div>
        </div>
      )}

      {previewStory && (
        <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50">
          <div
            className="bg-white rounded-2xl p-4 max-w-sm w-full mx-4 shadow-2xl relative"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setPreviewStory(null)}
              className="absolute top-3 right-3 text-gray-500 hover:text-gray-700"
            >
              <X size={20} />
            </button>

            <p className="text-center text-sm font-semibold mb-2">@{previewStory.username}</p>

            <img
              src={previewStory.image_url}
              alt={previewStory.caption}
              className="rounded-xl w-full h-80 object-cover mb-3"
            />

            <p className="text-center text-sm text-gray-700 italic">
              {previewStory.caption || "(tanpa caption)"}
            </p>

            {previewStory.username === currentUser && (
              <div className="flex justify-center gap-3 mt-3">
                <button
                  onClick={() => {
                    setEditId(previewStory.id);
                    setStoryImage(previewStory.image_url);
                    setStoryCaption(previewStory.caption || "");
                    setShowForm(true);
                    setPreviewStory(null);
                  }}
                  className="flex items-center gap-1 bg-yellow-400 text-white px-3 py-1 rounded-lg"
                >
                  <Pencil size={14} /> Edit
                </button>

                <button
                  onClick={() => handleDelete(previewStory.id)}
                  className="flex items-center gap-1 bg-red-500 text-white px-3 py-1 rounded-lg"
                >
                  <Trash2 size={14} /> Hapus
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
