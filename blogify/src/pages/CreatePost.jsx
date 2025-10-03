import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { samplePosts } from "../data/sample";

export default function CreatePost() {
  const navigate = useNavigate();

  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [author, setAuthor] = useState("Nidhi");
  const [image, setImage] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    const newId = samplePosts.length ? samplePosts[samplePosts.length - 1].id + 1 : 1;

    const newPost = {
      id: newId,
      title,
      content,
      author,
      image: image || "https://picsum.photos/800/400",
      date: new Date().toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric",
      }),
    };

    // Add new post to shared posts array
    samplePosts.push(newPost);

    // Navigate to the new post page
    navigate(`/post/${newId}`);
  };

  return (
    <div className="max-w-md mx-auto p-8">
      <h1 className="text-2xl font-bold mb-4">Create a New Post</h1>
      <form className="flex flex-col space-y-4" onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
          className="border p-2 rounded bg-gray-800 text-gray-100"
        />
        <textarea
          placeholder="Content"
          value={content}
          onChange={(e) => setContent(e.target.value)}
          required
          rows="6"
          className="border p-2 rounded bg-gray-800 text-gray-100"
        />
        <input
          type="text"
          placeholder="Author"
          value={author}
          onChange={(e) => setAuthor(e.target.value)}
          className="border p-2 rounded bg-gray-800 text-gray-100"
        />
        <input
          type="text"
          placeholder="Image URL (optional)"
          value={image}
          onChange={(e) => setImage(e.target.value)}
          className="border p-2 rounded bg-gray-800 text-gray-100"
        />
        <button
          type="submit"
          className="bg-blue-500 text-white py-2 rounded hover:bg-blue-600 transition"
        >
          Publish
        </button>
      </form>
    </div>
  );
}
