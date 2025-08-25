import { Link } from "react-router-dom";

export const Home = () => {
  return (
    <section id="home" className="bg-gray-50 text-gray-900">
      <div className="min-h-screen w-full px-6 sm:px-12 md:px-20 py-20 pt-32 flex items-center justify-center">
        <div className="flex flex-col w-full max-w-screen-xl space-y-12">

          {/* Hero Section */}
          <div className="flex flex-col-reverse lg:flex-row items-center justify-between gap-8 shadow-md rounded-2xl p-8 bg-white hover:shadow-lg transition-all duration-300">
            {/* Text */}
            <div className="text-center lg:text-left pt-6">
              <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold">
                Welcome to
              </h1>
              <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold pt-2 text-blue-600">
                MindMitra
              </h1>
              <p className="text-blue-600 text-xl sm:text-2xl md:text-3xl mt-3 font-semibold">
                Your AI Companion for Mental Health
              </p>
            </div>
            {/* Image */}
            <div className="flex justify-center">
              <img
                src="/People.png"
                alt="MindMitra illustration"
                className="w-40 sm:w-56 md:w-80 h-auto object-contain hover:scale-105 transition-transform duration-500"
              />
            </div>
          </div>

          {/* Core Objective */}
          <div className="shadow-md rounded-2xl p-8 bg-white hover:shadow-lg transition-all duration-300">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-center lg:text-left">
              💡 Our Core Objective
            </h2>
            <p className="text-lg sm:text-xl md:text-2xl font-medium text-gray-700 mt-4">
              At <span className="font-bold text-blue-600">MindMitra</span>, our mission is simple yet profound —
              to make mental health support accessible, non-judgmental, and always available.
              We believe that everyone deserves a safe space to share, reflect, and heal —
              and we're building technology to make that a reality.
            </p>
          </div>

          {/* AI Chatbot Features */}
          <div className="shadow-md rounded-2xl p-8 bg-white hover:shadow-lg transition-all duration-300">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-center lg:text-left">
              Our AI-powered chatbot acts as your compassionate companion, designed to:
            </h2>
            <ul className="list-disc list-inside text-lg sm:text-xl md:text-2xl font-medium text-gray-700 mt-6 space-y-3">
              <li>Provide a safe, anonymous space for you to express your feelings</li>
              <li>Engage in meaningful conversations that help you reflect and grow</li>
              <li>Offer resources and support tailored to your unique needs</li>
              <li>Foster a community of understanding and empathy</li>
            </ul>
          </div>

          {/* Why Chatbot */}
          <div className="shadow-md rounded-2xl p-8 bg-white hover:shadow-lg transition-all duration-300">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-center lg:text-left">
              💬 Why a Chatbot for Mental Health?
            </h2>
            <p className="text-lg sm:text-xl md:text-2xl font-medium text-gray-700 mt-4">
              In a world where stress, burnout, and emotional challenges are increasingly common,
              many people hesitate to reach out for help due to stigma, time constraints, or lack of access.
            </p>
            <h3 className="text-2xl sm:text-3xl md:text-4xl font-bold mt-6">
              Here's how our chatbot bridges that gap:
            </h3>
            <ul className="list-disc list-inside text-lg sm:text-xl md:text-2xl font-medium text-gray-700 mt-6 space-y-3">
              <li><b>Instant Access:</b> No appointments, no waiting. Just start the chat.</li>
              <li><b>Private & Confidential:</b> Talk openly, without fear of being judged.</li>
              <li><b>Evidence-Based Support:</b> Responses crafted using CBT, mindfulness & EI principles.</li>
              <li><b>Guided Self-Help:</b> Journaling prompts, breathing exercises, daily check-ins, mood tracking.</li>
            </ul>
            <p className="text-lg sm:text-xl md:text-2xl font-semibold text-gray-800 mt-6">
              Whether you're feeling overwhelmed, anxious, lonely, or just need someone to talk to — <br />
              <span className="text-blue-600 font-bold">MindMitra is here for you 24x7.</span>
            </p>
          </div>

          {/* CTA */}
          <div className="flex justify-center lg:justify-start">
            <Link
              to="/chat"
              className="bg-blue-500 hover:bg-blue-600 transition duration-300 px-8 py-3 rounded-xl font-semibold text-white shadow-md text-lg"
            >
              Click Here to Chat
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};
