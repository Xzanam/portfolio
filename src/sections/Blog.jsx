import { useState } from 'react';
import { blogPosts } from '../content/blog/index.js';
import { FaArrowLeft, FaClock } from 'react-icons/fa';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';

const Blog = () => {
  const [selectedPost, setSelectedPost] = useState(null);
  const [postContent, setPostContent] = useState('');

  const loadPost = async (slug) => {
    try {
      const response = await fetch(`/src/content/blog/${slug}.md`);
      const text = await response.text();
      setPostContent(text);
      setSelectedPost(slug);
    } catch (error) {
      console.error('Error loading post:', error);
    }
  };

  const goBack = () => {
    setSelectedPost(null);
    setPostContent('');
  };

  if (selectedPost) {
    const post = blogPosts.find((p) => p.slug === selectedPost);
    return (
      <section className="c-space my-20" id="blog">
        <button
          onClick={goBack}
          className="flex items-center gap-2 text-gray-400 hover:text-white transition-colors mb-6"
        >
          <FaArrowLeft />
          <span>Back to Blog</span>
        </button>

        <article className="bg-black-200 rounded-xl p-8 border border-gray-800">
          <h1 className="text-3xl font-bold text-white mb-4">{post?.title}</h1>
          <div className="flex items-center gap-4 text-gray-500 text-sm mb-8">
            <span>{post?.date}</span>
            <span>•</span>
            <span className="flex items-center gap-1">
              <FaClock />
              {post?.readTime}
            </span>
          </div>

          <div className="prose prose-invert max-w-none">
            <ReactMarkdown remarkPlugins={[remarkGfm]}>{postContent}</ReactMarkdown>
          </div>
        </article>
      </section>
    );
  }

  return (
    <section className="c-space my-20" id="blog">
      <p className="head-text">Blog</p>
      <p className="text-gray-400 mt-4 mb-8">
        Thoughts on software development, machine learning, and my learning journey.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {blogPosts.map((post) => (
          <div
            key={post.slug}
            onClick={() => loadPost(post.slug)}
            className="bg-black-200 rounded-xl p-6 border border-gray-800 cursor-pointer hover:border-gray-600 transition-all duration-300 hover:transform hover:scale-105"
          >
            <h3 className="text-xl font-semibold text-white mb-3">{post.title}</h3>
            <p className="text-gray-400 text-sm mb-4 line-clamp-3">{post.excerpt}</p>
            <div className="flex items-center justify-between text-gray-500 text-xs">
              <span>{post.date}</span>
              <span className="flex items-center gap-1">
                <FaClock />
                {post.readTime}
              </span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Blog;
