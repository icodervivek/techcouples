"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";

const categories = [
  "All Posts",
  "Digital marketing",
  "Web Design and Development",
];

const blogs = [
  {
    id: 1,
    title: "For beginners, What is SEO and how does it help a website grow",
    excerpt:
      "Many beginners feel lost when they hear the term about SEO. You launch a website, post some content, wait for traffic to the website, and almost nothing happens. That is where understanding SEO changes everything, becaus...",
    date: "10 December 2025",
    category: "Digital marketing",
    image: "/blog-1.jpg", // replace with real image
    slug: "/blogs/what-is-seo",
  },
  {
    id: 2,
    title: "Your First Headless Project in Web Design and Development",
    excerpt:
      "Ever feel like you are immobilized when you want to launch a mobile app but all the content of your website is just sitting in a traditional CMS? Or perhaps you have thought that it would be great if you ...",
    date: "4 December 2025",
    category: "Web Design and Development",
    image: "/blog-2.jpg",
    slug: "/blogs/headless-project",
  },
];

export default function BlogsSection() {
  const [activeCategory, setActiveCategory] = useState("All Posts");

  const filteredBlogs =
    activeCategory === "All Posts"
      ? blogs
      : blogs.filter((b) => b.category === activeCategory);

  return (
    <section className="py-20 bg-gray-950 text-white">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <h2 className="text-4xl sm:text-5xl font-extrabold text-center tracking-widest mb-14">
          Our <span className="text-blue-400">Blogs</span>
        </h2>

        <div className="grid grid-cols-1 lg:grid-cols-[1fr_280px] gap-12">
          {/* LEFT: Blog List */}
          <div className="space-y-12">
            {filteredBlogs.map((blog) => (
              <div
                key={blog.id}
                className="grid grid-cols-1 sm:grid-cols-[180px_1fr] gap-6 pb-10 border-b border-white/10"
              >
                {/* Image */}
                <div className="overflow-hidden rounded-lg bg-white/5 border border-white/10">
                  <Image
                    src={blog.image}
                    alt={blog.title}
                    height={500}
                    width={500}
                    className="w-full h-full object-cover"
                  />
                </div>

                {/* Content */}
                <div>
                  <p className="text-xs text-neutral-400 mb-2">
                    {blog.date} &nbsp; | &nbsp; {blog.category}
                  </p>

                  <h3 className="text-lg sm:text-xl font-semibold leading-snug mb-3">
                    {blog.title}
                  </h3>

                  <p className="text-sm text-neutral-300 leading-relaxed mb-4">
                    {blog.excerpt}
                  </p>

                  <Link
                    href={blog.slug}
                    className="text-sm font-medium text-blue-400 hover:underline"
                  >
                    Continue Reading
                  </Link>
                </div>
              </div>
            ))}
          </div>

          {/* RIGHT: Categories */}
          <aside className="border-l border-white/10 pl-8">
            <h4 className="text-lg font-semibold mb-6">Categories</h4>

            <ul className="space-y-4 text-sm">
              {categories.map((cat) => (
                <li key={cat}>
                  <button
                    onClick={() => setActiveCategory(cat)}
                    className={`transition ${
                      activeCategory === cat
                        ? "text-white font-semibold"
                        : "text-neutral-400 hover:text-white"
                    }`}
                  >
                    {cat}
                  </button>
                </li>
              ))}
            </ul>
          </aside>
        </div>
      </div>
    </section>
  );
}
