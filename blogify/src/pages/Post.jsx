import { useParams, Link } from "react-router-dom";
import { samplePosts } from "../data/sample";
 // import shared posts

export default function Post() {
  const { id } = useParams();
  const post = samplePosts.find((p) => p.id === parseInt(id));

  if (!post) {
    return (
      <div className="text-center text-xl mt-20 text-gray-300">
        Post not found 😢
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-6 py-12">
      {/* Back Button */}
      <Link
        to="/"
        className="inline-block mb-8 text-indigo-400 hover:text-indigo-300 transition-colors"
      >
        ← Back to Home
      </Link>

      {/* Featured Image */}
      <img
        src={post.image}
        alt={`${post.title} featured image`}
        className="w-full h-64 md:h-80 object-cover rounded-2xl shadow-lg mb-8"
      />

      {/* Title */}
      <h1 className="text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-indigo-400 to-purple-400 mb-4">
        {post.title}
      </h1>

      {/* Meta Info */}
      <div className="text-gray-400 text-sm mb-6">
        By <span className="font-medium text-gray-200">{post.author}</span> · {post.date}
      </div>

      {/* Content */}
      <div className="text-lg leading-relaxed text-gray-300 whitespace-pre-line">
        {post.content}
      </div>
    </div>
  );
}
