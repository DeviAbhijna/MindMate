'use client';

import Image from "next/image";
import { useEffect } from "react";
import AOS from "aos";
import 'aos/dist/aos.css';

export default function HomePage() {
  useEffect(() => {
    AOS.init({ duration: 800 });
  }, []);

  return (
    <>
      {/* Top Navbar */}
     
     

      {/* Main Hero Section */}
      <main className="pt-32 px-6 pb-16 bg-white dark:bg-gray-950 text-gray-900 dark:text-white flex flex-col items-center justify-center">
        <div className="flex flex-col-reverse md:flex-row items-center justify-between max-w-6xl gap-12 w-full">
          {/* Text Section */}
          <div className="text-center md:text-left flex-1" data-aos="fade-right">
            <h2 className="text-6xl sm:text-7xl font-bold text-blue-600 leading-tight"
          >
              Welcome to MindMate 💙
            </h2>
            <p className="mt-4 text-lg text-gray-700 dark:text-gray-300">
              Your personal AI-powered companion for journaling, mental wellness, and emotional support.
            </p>
            <div className="mt-6 flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
              <a
                href="/sign-up"
                className="bg-blue-600 text-white px-6 py-3 rounded-md hover:bg-blue-700"
              >
                Get Started
              </a>
              <a
                href="#features"
                className="border border-blue-600 text-blue-600 px-6 py-3 rounded-md hover:bg-blue-50 dark:hover:bg-gray-800"
              >
                Learn More
              </a>
            </div>
          </div>

          {/* Image Section */}
          <div className="flex-1" data-aos="fade-left">
            <Image
              src="/hero.svg"
              alt="MindMate Illustration"
              width={480}
              height={480}
              className="w-full max-w-md mx-auto"
              priority
            />
          </div>
        </div>

        {/* Bottom Description */}
        <p className="mt-12 text-gray-500 text-sm max-w-xl text-center" data-aos="fade-up">
          MindMate helps you track your thoughts, improve your mental health, and talk to an AI that listens. Start your wellness journey today.
        </p>
      </main>

      {/* Features Section */}
      <section id="features" className="bg-gray-100 dark:bg-gray-900 py-20 px-4 sm:px-8" data-aos="fade-up">
        <div className="max-w-5xl mx-auto text-center">
          <h3 className="text-3xl font-bold text-blue-500 mb-6">Why MindMate?</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 text-left">
            <div className="p-6 bg-white dark:bg-gray-800 rounded shadow">
              <h4 className="text-xl font-semibold text-blue-600">AI Chat Support</h4>
              <p className="text-gray-600 dark:text-gray-300 mt-2">
                Talk to a friendly AI that listens and supports you 24/7.
              </p>
            </div>
            <div className="p-6 bg-white dark:bg-gray-800 rounded shadow">
              <h4 className="text-xl font-semibold text-blue-600">Mental Health Tracking</h4>
              <p className="text-gray-600 dark:text-gray-300 mt-2">
                Reflect daily and watch your mental health improve over time.
              </p>
            </div>
            <div className="p-6 bg-white dark:bg-gray-800 rounded shadow">
              <h4 className="text-xl font-semibold text-blue-600">Private & Secure Journaling</h4>
              <p className="text-gray-600 dark:text-gray-300 mt-2">
                Your data stays safe, encrypted, and accessible only to you.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
