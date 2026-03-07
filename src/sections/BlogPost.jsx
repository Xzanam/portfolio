import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { blogPosts } from '../content/blog/index.js';
import { FaArrowLeft, FaClock } from 'react-icons/fa';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';

const BlogPost = () => {
  const { slug } = useParams();
  const [postContent, setPostContent] = useState('');
  const [loading, setLoading] = useState(true);

  const post = blogPosts.find((p) => p.slug === slug);

  useEffect(() => {
    const loadPost = async () => {
      setLoading(true);
      try {
        const response = await fetch(`/src/content/blog/${slug}.md`);
        const text = await response.text();
        setPostContent(text);
      } catch (error) {
        console.error('Error loading post:', error);
      }
      setLoading(false);
    };

    if (slug) {
      loadPost();
    }
  }, [slug]);

  if (!post) {
    return (
      <section className="c-space my-20 pt-20">
        <Link to="/blog" className="flex items-center gap-2 text-gray-400 hover:text-white transition-colors mb-6">
          <FaArrowLeft />
          <span>Back to Blog</span>
        </Link>
        <p className="text-white text-2xl">Post not found</p>
      </section>
    );
  }

  if (loading) {
    return (
      <section className="c-space my-20 pt-20">
        <div className="flex items-center justify-center min-h-[50vh]">
          <p className="text-gray-400 text-xl">Loading...</p>
        </div>
      </section>
    );
  }

  return (
    <section className="c-space my-20 pt-20">
      <Link to="/blog" className="flex items-center gap-2 text-gray-400 hover:text-white transition-colors mb-6">
        <FaArrowLeft />
        <span>Back to Blog</span>
      </Link>

      <article className="bg-black-200 rounded-xl p-8 md:p-12 border border-gray-800 max-w-6xl mx-auto">
        <h1 className="text-3xl md:text-4xl font-bold text-white mb-4">{post.title}</h1>
        <div className="flex items-center gap-4 text-gray-500 text-lg mb-8">
          <span>{post.date}</span>
          <span>•</span>
          <span className="flex items-center gap-1">
            <FaClock />
            {post.readTime}
          </span>
        </div>

        <div className="prose prose-invert max-w-none">
          <ReactMarkdown remarkPlugins={[remarkGfm]}>{postContent}</ReactMarkdown>
        </div>
      </article>
    </section>
  );
};

export default BlogPost;
