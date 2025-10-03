import { Link } from "react-router-dom";

function PostCard({ title, excerpt, author, date, id }) {
  return (
    <div className="bg-gradient-to-br from-gray-800 to-gray-900 rounded-3xl p-6 shadow-lg hover:shadow-2xl transform hover:-translate-y-2 hover:scale-105 transition-all duration-300">
      {/* Image */}
      <div className="w-full h-48 rounded-xl overflow-hidden mb-4">
        <img
          src={`https://picsum.photos/400/200?random=${id}`}
          alt={title}
          className="w-full h-full object-cover hover:scale-110 transition-transform duration-300"
        />
      </div>

      {/* Title */}
      <h2 className="text-2xl font-bold mb-2 font-poppins bg-clip-text text-transparent bg-gradient-to-r from-indigo-400 to-purple-400 hover:from-purple-400 hover:to-indigo-400 transition-colors duration-300">
        {title}
      </h2>

      {/* Excerpt */}
      <p className="text-gray-300 mb-4 line-clamp-3">{excerpt}</p>

      {/* Author & Date */}
      <div className="flex justify-between items-center text-sm text-gray-400 mb-4">
        <span>By {author}</span>
        <span>{date}</span>
      </div>

      {/* Read More Button */}
      <Link
        to={`/post/${id}`}
        className="inline-block px-6 py-2 bg-indigo-600 rounded-full text-white font-medium hover:bg-indigo-500 shadow-md hover:shadow-xl hover:scale-105 transition-all duration-300"
      >
        Read More →
      </Link>
    </div>
  );
}

export default PostCard;
