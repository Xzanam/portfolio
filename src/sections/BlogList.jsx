import { Link } from 'react-router-dom';
import { blogPosts } from '../content/blog/index.js';
import { FaClock } from 'react-icons/fa';

const BlogList = () => {
  return (
    <section className="c-space my-20 pt-20">
      <p className="head-text">Blog</p>
      <p className="text-gray-400 text-xl mt-4 mb-12">
        Thoughts on software development, machine learning, and my learning journey.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {blogPosts.map((post) => (
          <Link
            key={post.slug}
            to={`/blog/${post.slug}`}
            className="bg-black-200 rounded-xl p-6 border border-gray-800 cursor-pointer hover:border-gray-600 transition-all duration-300 hover:transform hover:scale-105 block"
          >
            <h3 className="text-2xl font-semibold text-white mb-3">{post.title}</h3>
            <p className="text-gray-400 text-lg mb-4 line-clamp-3">{post.excerpt}</p>
            <div className="flex items-center justify-between text-gray-500 text-base">
              <span>{post.date}</span>
              <span className="flex items-center gap-1">
                <FaClock />
                {post.readTime}
              </span>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
};

export default BlogList;
