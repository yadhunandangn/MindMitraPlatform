import React from "react";
import { Link } from "react-router-dom";

export const Blog1 = () => {
  return (
    <section className="w-full bg-gray-50 min-h-screen">
      <div className="max-w-4xl mx-auto px-6 sm:px-12 md:px-20 py-20 pt-32">

        {/* Back Button */}
        <div className="mb-6">
          <Link
            to="/blogs"
            className="text-blue-600 font-medium hover:underline"
          >
            ← Back to Blogs
          </Link>
        </div>

        {/* Header */}
        <h1 className="text-4xl sm:text-5xl font-extrabold text-blue-600 mb-6">
          You Are Not Alone: Breaking the Silence Around Mental Health
        </h1>

        {/* Image */}
        <div className="mb-10">
          <img
            src="/blog1.png"
            alt="You Are Not Alone"
            className="w-full rounded-2xl shadow-lg"
          />
        </div>

        {/* Full Article */}
        <article className="text-lg text-gray-700 leading-relaxed space-y-6">
          <p>
            Mental health has long been shrouded in stigma. Many people continue
            to suffer in silence, feeling isolated and misunderstood. The truth
            is — you are not alone. Millions of people around the world face
            challenges with their mental well-being every single day.
          </p>

          <p>
            Breaking the silence begins with one courageous step: talking about
            it. Whether it’s sharing your feelings with a trusted friend,
            seeking therapy, or joining a community support group, opening up
            can be the first step toward healing.
          </p>

          <p>
            Stigma thrives in silence, but when we speak openly about our
            struggles, we create a culture of compassion and understanding.
            Instead of hiding our emotions, we begin to see that vulnerability
            is not weakness — it is strength.
          </p>

          <p>
            If you’re struggling, remember that your story matters. Reaching out
            for help is not a burden to others; it’s an act of bravery. Mental
            health professionals, family, and friends can be powerful allies on
            your journey.
          </p>

          <p>
            Together, we can rewrite the narrative around mental health.
            Breaking the silence not only helps individuals find healing, but
            also inspires others to seek support without fear or shame.
          </p>

          <p className="font-semibold text-gray-800">
            You are not alone. By speaking up, you remind others of the same —
            and in that connection, healing begins.
          </p>
        </article>
      </div>
    </section>
  );
};
