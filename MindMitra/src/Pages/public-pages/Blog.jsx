import React from "react";
import { Link } from "react-router-dom";

export const Blog = () => {
  const blogs = [
    {
      title: "You Are Not Alone: Breaking the Silence Around Mental Health",
      excerpt:
        "Mental health has long been shrouded in stigma. Many suffer in silence, but the truth is — you are not alone. Millions face challenges daily, and it’s time to break the silence.",
      link: "blog1",
      image: "/blog1.png",
    },
    {
      title: "5-Minute Mindfulness: Quick Practices for Busy Lives",
      excerpt:
        "In our fast-paced world, mindfulness doesn’t need hours of meditation. Even five minutes a day can help reduce stress, sharpen focus, and bring calm to daily life.",
      link: "/Blog2",
      image: "/blog2.png",
    },
    {
      title: "Friend or AI? How a Chatbot Can Be Your Emotional Companion",
      excerpt:
        "Loneliness can sneak in — AI companions like MindMitra provide empathy and support. While not a replacement for people, they offer comfort when you need it most.",
      link: "/Blog3",
      image: "/blog3.png",
    },
    {
      title: "Stress Detox: Practical Tips to Unwind and Recharge",
      excerpt:
        "Modern life moves fast — and stress follows. Quick breaks, mindful breathing, and unplugging from screens can reset your mind and prevent burnout.",
      link: "/Blog4",
      image: "/blog4.png",
    },
    {
      title: "The Power of Listening: How to Support a Friend in Need",
      excerpt:
        "True listening means more than hearing words. It’s about understanding feelings and showing care. A kind ear can make all the difference in healing.",
      link: "/Blog5",
      image: "/bolg5.png",
    },
    {
      title: "Small Steps, Big Change: Building a Habit of Self-Care",
      excerpt:
        "Self-care is about consistent small actions, not perfection. Even five minutes a day can boost resilience and long-term well-being.",
      link: "/Blog6",
      image: "/blog6.png",
    },
    {
      title: "MindMitra Stories: Real Conversations, Real Impact",
      excerpt:
        "Behind every chat is a story of comfort and hope. Discover how MindMitra has been a steady companion, easing anxiety and celebrating wins.",
      link: "/Blog7",
      image: "/blog7.png",
    },
  ];

  return (
    <section className="w-full bg-gray-50 border-b border-gray-200">
      <div className="min-h-screen w-full px-6 sm:px-12 md:px-20 py-20 pt-32 max-w-screen-xl mx-auto">

        {/* Page Heading */}
        <div className="text-center mb-16">
          <h1 className="text-5xl font-extrabold text-blue-600 mb-4">
            Welcome to the Blog
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto font-medium">
            Explore articles on mental health, self-care, and personal growth —
            written to inspire, guide, and support your journey.
          </p>
        </div>

        {/* Blog Grid */}
        <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-3">
          {blogs.map((blog, index) => (
            <div
              key={index}
              className="bg-white shadow-md rounded-2xl overflow-hidden hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col"
            >
              {/* Image */}
              <div className="h-56 w-full overflow-hidden">
                <img
                  src={blog.image}
                  alt={blog.title}
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                />
              </div>

              {/* Content */}
              <div className="p-6 flex flex-col flex-grow">
                <h2 className="text-2xl font-bold text-gray-800 mb-3">
                  {blog.title}
                </h2>
                <p className="text-gray-600 text-base flex-grow">
                  {blog.excerpt}
                </p>
                <Link
                  to={blog.link}
                  className="mt-6 inline-block px-5 py-2 bg-blue-500 text-white rounded-xl font-semibold shadow-md hover:bg-blue-600 transition-all duration-300 self-start"
                >
                  Read More →
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
