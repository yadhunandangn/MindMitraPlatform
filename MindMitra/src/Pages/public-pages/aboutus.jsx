import { Link } from "react-router-dom";
import { Heart, Shield, Globe, Users, Lightbulb, MessageCircle } from "lucide-react";

export const AboutUs = () => {
  return (
    <section id="about" className="bg-gray-50 text-gray-900 min-h-screen py-20 px-6 sm:px-12 md:px-20 pt-32">
      <div className="w-full max-w-screen-xl mx-auto space-y-20">

        {/* Heading */}
        <div className="text-center">
          <h1 className="text-5xl font-extrabold text-gray-800 mb-6">
            About <span className="text-blue-600">Mind</span>
            <span className="text-green-500">Mitra</span>
          </h1>
          <p className="text-xl md:text-2xl text-gray-600 max-w-3xl mx-auto font-medium">
            Your trusted companion for mental health support, emotional well-being, and personal growth.
            We’re here to ensure no one has to struggle alone.
          </p>
        </div>

        {/* Our Mission */}
        <div className="bg-white shadow-lg rounded-2xl p-10 text-center md:text-left">
          <h2 className="text-3xl md:text-4xl font-bold text-blue-600 mb-4">Our Mission</h2>
          <p className="text-lg md:text-xl text-gray-700 leading-relaxed">
            To make mental wellness accessible, empathetic, and stigma-free. MindMitra empowers individuals
            with tools, resources, and compassionate support to navigate life’s challenges confidently.
          </p>
        </div>

        {/* Our Story */}
        <div className="bg-white shadow-lg rounded-2xl p-10 text-center md:text-left">
          <h2 className="text-3xl md:text-4xl font-bold text-orange-500 mb-4">Our Story</h2>
          <p className="text-lg md:text-xl text-gray-700 leading-relaxed">
            Born from the idea that mental health help should be as easy as sending a text, MindMitra blends
            technology with empathy — a safe, judgment-free space inspired by Indian cultural values of
            community and care.
          </p>
        </div>

        {/* What We Do */}
        <div>
          <h2 className="text-3xl md:text-4xl font-bold text-green-600 mb-8 text-center">What We Do</h2>
          <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-8">
            {[
              "24/7 AI-powered emotional support",
              "Mood tracking & progress monitoring",
              "Personalized self-help exercises",
              "Curated resources & therapist referrals",
              "Guidance from CBT & mindfulness",
              "Safe journaling & reflection space"
            ].map((item, index) => (
              <div key={index} className="bg-white shadow-md rounded-xl p-6 hover:shadow-xl transition">
                <p className="text-gray-700 font-semibold text-lg">{item}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Core Values */}
        <div>
          <h2 className="text-3xl md:text-4xl font-bold text-purple-600 mb-8 text-center">Core Values</h2>
          <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-8">
            {[
              { icon: <Heart className="text-red-500 w-6 h-6" />, text: "Empathy – Listening without judgment" },
              { icon: <Shield className="text-blue-500 w-6 h-6" />, text: "Confidentiality – Your privacy is our priority" },
              { icon: <Globe className="text-green-500 w-6 h-6" />, text: "Accessibility – Help for everyone, anywhere" },
              { icon: <Users className="text-purple-500 w-6 h-6" />, text: "Inclusivity – Welcoming all voices & experiences" },
              { icon: <Lightbulb className="text-yellow-500 w-6 h-6" />, text: "Innovation – Science & tech for wellness" }
            ].map((value, i) => (
              <div key={i} className="flex items-start gap-3 bg-white shadow-md rounded-xl p-6 hover:shadow-xl transition">
                {value.icon}
                <p className="text-gray-700 font-semibold">{value.text}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Why It Matters */}
        <div className="bg-white shadow-lg rounded-2xl p-10 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-red-600 mb-4">Why It Matters</h2>
          <p className="text-lg md:text-xl text-gray-700 max-w-3xl mx-auto leading-relaxed mb-4">
            Millions in India silently struggle with mental health challenges. Stigma and lack of resources
            prevent many from seeking help. MindMitra bridges this gap — instantly, privately, and without judgment.
          </p>
          <p className="text-lg md:text-xl font-medium text-gray-800">
            Because everyone deserves to be heard, supported, and valued.
          </p>
        </div>

        {/* Testimonials */}
        <div>
          <h2 className="text-3xl md:text-4xl font-bold text-teal-600 mb-8 text-center">What People Say</h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-white shadow-md rounded-xl p-6">
              <MessageCircle className="w-8 h-8 text-blue-500 mb-3" />
              <blockquote className="italic text-gray-700">
                “MindMitra helped me through one of the hardest times in my life. It was like talking to a friend who truly understood.”
              </blockquote>
            </div>
            <div className="bg-white shadow-md rounded-xl p-6">
              <MessageCircle className="w-8 h-8 text-green-500 mb-3" />
              <blockquote className="italic text-gray-700">
                “I love how easy it is to just open the app and have a safe space to vent, reflect, and feel heard.”
              </blockquote>
            </div>
          </div>
        </div>

        {/* Call to Action */}
        <div className="bg-gradient-to-r from-blue-500 to-blue-600 shadow-lg rounded-2xl p-12 text-center text-white">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">Start Your Journey Today</h2>
          <p className="text-lg md:text-xl max-w-2xl mx-auto mb-8 font-medium">
            Don’t wait for the “right moment” to take care of your mental health. Start a conversation with MindMitra now and take your first step towards emotional well-being.
          </p>
          <Link
            to="/chat"
            className="inline-block bg-white text-blue-600 hover:bg-gray-100 px-8 py-4 rounded-xl font-bold shadow-lg transition duration-300"
          >
            Chat with MindMitra
          </Link>
        </div>

      </div>
    </section>
  );
};
