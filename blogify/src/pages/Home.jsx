import PostCard from "../components/PostCard";

const samplePosts = [
  {
    id: 1,
    title: "Building a Full-Stack Blogging Platform",
    excerpt: "Learn how I created Blogify using React, Tailwind, Node.js, and MongoDB...",
    author: "Nidhi",
    date: "Sep 27, 2025",
  },
  {
    id: 2,
    title: "10 Tips for Writing Engaging Blogs",
    excerpt: "Boost your readership with these easy-to-follow writing tips and strategies...",
    author: "Nidhi",
    date: "Sep 25, 2025",
  },
  {
    id: 3,
    title: "Understanding Dark Mode in Web Design",
    excerpt: "Dark mode is trending — here’s how to implement it elegantly in your apps...",
    author: "Nidhi",
    date: "Sep 22, 2025",
  },
];

export default function Home() {
  return (
    <div className="min-h-screen py-12 px-6">
      <h1 className="text-4xl font-bold mb-10 font-poppins text-black-400 text-center">
        Latest Blogs
      </h1>

      <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
        {samplePosts.map((post) => (
          <PostCard key={post.id} {...post} />
        ))}
      </div>
    </div>
  );
}
