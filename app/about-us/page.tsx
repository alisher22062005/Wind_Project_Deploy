"use client";
import { useEffect, useState } from "react";
import Header from "../shared/Header";
import CircularIndeterminate from "../shared/Loading";

export default function AboutUs() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setTimeout(() => {
      setLoading(false);
    }, 1000);
  }, []);
  if (loading) {
    return (
      <>
        <div className="h-[100vh] w-full flex items-center justify-center">
          <CircularIndeterminate />
        </div>
        ;
      </>
    );
  } else {
    return (
      <>
        {" "}
        <Header />
        <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            {/* Header */}
            <header className="bg-white p-10 text-center rounded-3xl shadow-2xl mb-12">
              <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-green-500 to-blue-600 rounded-2xl mb-6 shadow-lg shadow-green-500/40">
                <svg
                  className="w-12 h-12 text-white"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M13 10V3L4 14h7v7l9-11h-7z"
                  />
                </svg>
              </div>
              <h1 className="text-5xl font-bold bg-gradient-to-r from-green-500 to-blue-600 bg-clip-text text-transparent mb-3">
                Wind Farm Planner
              </h1>
              <p className="text-xl text-slate-500 font-medium">
                Empowering the Future of Renewable Energy
              </p>
            </header>

            {/* Content Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
              {/* Mission Card */}
              <div className="bg-white p-10 rounded-3xl shadow-xl hover:shadow-2xl transition-all duration-300 hover:-translate-y-2">
                <div className="w-16 h-16 bg-gradient-to-br from-green-500 to-blue-600 rounded-2xl flex items-center justify-center mb-6">
                  <svg
                    className="w-8 h-8 text-white"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                    />
                  </svg>
                </div>
                <h2 className="text-3xl font-bold text-slate-800 mb-4">
                  Our Mission
                </h2>
                <p className="text-lg text-slate-600 mb-4">
                  We're revolutionizing how renewable energy projects are
                  planned and optimized. Our platform helps newcomers and
                  professionals efficiently locate optimal windmill placements
                  to maximize energy absorption.
                </p>
                <p className="text-lg text-slate-600">
                  By combining cutting-edge technology with user-friendly
                  design, we're making clean energy development accessible to
                  everyone.
                </p>
              </div>

              {/* Technology Card */}
              <div className="bg-white p-10 rounded-3xl shadow-xl hover:shadow-2xl transition-all duration-300 hover:-translate-y-2">
                <div className="w-16 h-16 bg-gradient-to-br from-green-500 to-blue-600 rounded-2xl flex items-center justify-center mb-6">
                  <svg
                    className="w-8 h-8 text-white"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"
                    />
                  </svg>
                </div>
                <h2 className="text-3xl font-bold text-slate-800 mb-4">
                  Smart Technology
                </h2>
                <p className="text-lg text-slate-600 mb-4">
                  Our advanced algorithms analyze terrain, wind patterns, and
                  environmental factors to suggest optimal turbine locations.
                </p>
                <span className="inline-block bg-green-50 text-green-700 px-4 py-2 rounded-full text-sm font-semibold border border-green-200">
                  ⚡ Under Active Development
                </span>
                <p className="text-lg text-slate-600 mt-4">
                  We're continuously refining our algorithms to deliver even
                  more accurate recommendations, ensuring maximum energy
                  efficiency for every project.
                </p>
              </div>
            </div>

            {/* Vision Section - Full Width */}
            <div className="bg-gradient-to-r from-green-500 to-blue-600 text-white rounded-3xl shadow-2xl p-16 mb-8">
              <h2 className="text-4xl font-bold text-center mb-6">
                The Future We're Building
              </h2>
              <p className="text-xl text-center text-white/95 max-w-3xl mx-auto mb-12">
                We're not just planning wind farms—we're creating an entire
                ecosystem for renewable energy innovation.
              </p>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {/* Energy Marketplace */}
                <div className="bg-white/15 backdrop-blur-lg p-8 rounded-2xl border border-white/20">
                  <h3 className="text-2xl font-bold mb-3 flex items-center gap-3">
                    <svg
                      className="w-6 h-6"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"
                      />
                    </svg>
                    Energy Marketplace
                  </h3>
                  <p className="text-white/90">
                    Coming soon: A revolutionary platform where users can buy
                    and sell renewable energy directly, creating a truly
                    distributed energy economy.
                  </p>
                </div>

                {/* Blockchain Integration */}
                <div className="bg-white/15 backdrop-blur-lg p-8 rounded-2xl border border-white/20">
                  <h3 className="text-2xl font-bold mb-3 flex items-center gap-3">
                    <svg
                      className="w-6 h-6"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z"
                      />
                    </svg>
                    Blockchain Integration
                  </h3>
                  <p className="text-white/90">
                    Future vision: Transfer energy via blockchain technology,
                    enabling regions with energy surpluses to support areas in
                    need—democratizing access to clean power globally.
                  </p>
                </div>

                {/* Global Impact */}
                <div className="bg-white/15 backdrop-blur-lg p-8 rounded-2xl border border-white/20">
                  <h3 className="text-2xl font-bold mb-3 flex items-center gap-3">
                    <svg
                      className="w-6 h-6"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                      />
                    </svg>
                    Global Impact
                  </h3>
                  <p className="text-white/90">
                    Our long-term goal: Create a worldwide network of renewable
                    energy projects, making sustainable power accessible to
                    every corner of the planet.
                  </p>
                </div>
              </div>
            </div>

            {/* Bottom Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {/* Values Card */}
              <div className="bg-white p-10 rounded-3xl shadow-xl hover:shadow-2xl transition-all duration-300 hover:-translate-y-2">
                <div className="w-16 h-16 bg-gradient-to-br from-green-500 to-blue-600 rounded-2xl flex items-center justify-center mb-6">
                  <svg
                    className="w-8 h-8 text-white"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
                    />
                  </svg>
                </div>
                <h2 className="text-3xl font-bold text-slate-800 mb-6">
                  Our Values
                </h2>
                <div className="relative pl-10 space-y-8">
                  <div className="absolute left-3 top-0 bottom-0 w-1 bg-gradient-to-b from-green-500 to-blue-600"></div>

                  <div className="relative">
                    <div className="absolute -left-9 top-1 w-4 h-4 bg-green-500 rounded-full border-4 border-white shadow-lg shadow-green-500/20"></div>
                    <h3 className="text-xl font-bold text-green-600 mb-2">
                      Accessibility
                    </h3>
                    <p className="text-slate-600">
                      Making renewable energy planning simple and available to
                      everyone, from beginners to experts.
                    </p>
                  </div>

                  <div className="relative">
                    <div className="absolute -left-9 top-1 w-4 h-4 bg-green-500 rounded-full border-4 border-white shadow-lg shadow-green-500/20"></div>
                    <h3 className="text-xl font-bold text-green-600 mb-2">
                      Innovation
                    </h3>
                    <p className="text-slate-600">
                      Continuously pushing boundaries with advanced algorithms
                      and emerging technologies like blockchain.
                    </p>
                  </div>

                  <div className="relative">
                    <div className="absolute -left-9 top-1 w-4 h-4 bg-green-500 rounded-full border-4 border-white shadow-lg shadow-green-500/20"></div>
                    <h3 className="text-xl font-bold text-green-600 mb-2">
                      Sustainability
                    </h3>
                    <p className="text-slate-600">
                      Committed to accelerating the global transition to clean,
                      renewable energy sources.
                    </p>
                  </div>

                  <div className="relative">
                    <div className="absolute -left-9 top-1 w-4 h-4 bg-green-500 rounded-full border-4 border-white shadow-lg shadow-green-500/20"></div>
                    <h3 className="text-xl font-bold text-green-600 mb-2">
                      Community
                    </h3>
                    <p className="text-slate-600">
                      Building a global network where energy producers and
                      consumers collaborate for a greener future.
                    </p>
                  </div>
                </div>
              </div>

              {/* Join Us Card */}
              <div className="bg-white p-10 rounded-3xl shadow-xl hover:shadow-2xl transition-all duration-300 hover:-translate-y-2">
                <div className="w-16 h-16 bg-gradient-to-br from-green-500 to-blue-600 rounded-2xl flex items-center justify-center mb-6">
                  <svg
                    className="w-8 h-8 text-white"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"
                    />
                  </svg>
                </div>
                <h2 className="text-3xl font-bold text-slate-800 mb-4">
                  Join the Movement
                </h2>
                <p className="text-lg text-slate-600 mb-4">
                  Whether you're planning your first wind farm or looking to
                  optimize energy distribution, we're here to help you make an
                  impact.
                </p>
                <p className="text-lg text-green-600 font-semibold">
                  Start planning smarter wind farms today and be part of the
                  renewable energy revolution.
                </p>
              </div>
            </div>
          </div>
        </div>
      </>
    );
  }
}
