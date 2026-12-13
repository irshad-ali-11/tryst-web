
import React from "react";
import {
  Heart,
  MessageCircle,
  HeartHandshake,
  ArrowRight,
  ShieldCheck,
} from "lucide-react";
import { Link } from "react-router";

const HomePage = () => {
  const features = [
    {
      icon: Heart,
      title: "Discover",
      description: "Find people who match your interests.",
    },
    {
      icon: HeartHandshake,
      title: "Match",
      description: "Create meaningful mutual connections.",
    },
    {
      icon: MessageCircle,
      title: "Connect",
      description: "Start conversations and get to know people.",
    },
  ];

  return (
    <main className="min-h-screen bg-[#111111] text-white">

      {/* Navbar */}
      <nav className="max-w-6xl mx-auto px-6 py-6
        flex justify-between items-center
        border-b border-white/10">

        <Link to="/" className="text-3xl font-bold tracking-tight">
          tryst<span className="text-pink-500">.</span>
        </Link>

        <div className="flex items-center gap-3">
          <Link
            to="/login"
            className="px-4 py-2 text-sm font-medium
            text-gray-300 hover:text-pink-500 transition"
          >
            Login
          </Link>

          <Link
            to="/signup"
            className="bg-pink-500 text-white px-5 py-2.5
            rounded-full text-sm font-semibold
            hover:bg-pink-600 transition"
          >
            Sign up
          </Link>
        </div>
      </nav>

      {/* Hero */}
      <section className="max-w-4xl mx-auto px-6
        pt-28 pb-32 text-center">

        <span className="inline-flex items-center
          text-pink-400 bg-pink-500/10 border
          border-pink-500/20 rounded-full px-4 py-2
          text-xs font-semibold tracking-widest">
          MEET · CONNECT · DISCOVER
        </span>

        <h2 className="text-5xl md:text-7xl font-bold
          tracking-tight leading-tight mt-8">
          A little closer to
          <span className="text-pink-500"> something </span>
          meaningful.
        </h2>

        <p className="max-w-xl mx-auto mt-7
          text-gray-400 text-lg leading-relaxed">
          Meet new people, discover genuine connections,
          and let something beautiful begin.
        </p>

        <div className="flex justify-center flex-wrap
          gap-4 mt-9">

          <Link
            to="/signup"
            className="flex items-center gap-2
            bg-pink-500 text-white px-7 py-3.5
            rounded-full font-semibold
            hover:bg-pink-600 hover:shadow-lg
            hover:shadow-pink-500/20 transition"
          >
            Create account
            <ArrowRight size={18} />
          </Link>

          <Link
            to="/login"
            className="border border-white/20
            text-white px-7 py-3.5 rounded-full
            font-semibold hover:border-pink-500
            hover:text-pink-400 transition"
          >
            Login
          </Link>
        </div>

        <div className="flex justify-center items-center
          gap-2 mt-8 text-gray-500 text-sm">
          <ShieldCheck size={17} className="text-pink-500" />
          Your privacy matters to us.
        </div>
      </section>

      {/* Features */}
      <section className="max-w-6xl mx-auto px-6 pb-24">

        <div className="text-center mb-12">
          <p className="text-pink-500 text-sm font-semibold
            tracking-widest">
            WHY TRYST
          </p>

          <h3 className="text-3xl md:text-4xl font-bold mt-3">
            Connections made simple.
          </h3>

          <p className="text-gray-400 mt-3">
            Everything you need to get started.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2
          md:grid-cols-3 gap-6">

          {features.map((feature) => {
            const Icon = feature.icon;

            return (
              <div
                key={feature.title}
                className="bg-[#1C1C1C] border
                border-white/10 rounded-2xl p-8
                hover:border-pink-500/50
                hover:-translate-y-1
                transition-all duration-300"
              >

                <div className="w-12 h-12 rounded-xl
                  bg-pink-500/10 flex items-center
                  justify-center">
                  <Icon className="text-pink-500" size={24} />
                </div>

                <h4 className="text-xl font-semibold mt-6">
                  {feature.title}
                </h4>

                <p className="text-gray-400 mt-3 leading-relaxed">
                  {feature.description}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* CTA */}
      <section className="max-w-6xl mx-auto px-6 pb-24">
        <div className="bg-[#1C1C1C] border border-pink-500/20
          rounded-3xl px-6 py-16 text-center">

          <h2 className="text-3xl md:text-4xl font-bold">
            Your story starts with
            <span className="text-pink-500"> Tryst.</span>
          </h2>

          <p className="text-gray-400 mt-4">
            Meet someone new. Make a connection.
          </p>

          <Link
            to="/signup"
            className="inline-flex items-center gap-2
            mt-8 bg-pink-500 hover:bg-pink-600
            px-7 py-3.5 rounded-full font-semibold
            transition"
          >
            Get started <ArrowRight size={18} />
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/10
        py-8 px-6 text-center">

        <Link to="/" className="text-2xl font-bold">
          tryst<span className="text-pink-500">.</span>
        </Link>

        <p className="text-sm text-gray-500 mt-3">
          © {new Date().getFullYear()} Tryst. All rights reserved.
        </p>
      </footer>

    </main>
  );
};

export default HomePage;
