"use client";

import React from "react";
import Image from "next/image";
import Navbar from "../components/navbar";
import Footer from "../components/footer";

import founderImg from "../../../public/rahul-bhardwaj.png"; // replace with your founder image
import team1 from "../../../public/jhon.png";
import team2 from "../../../public/team2.png";
import team3 from "../../../public/team3.png";



const teamMembers = [
  { name: "John Doe", role: "Software Engineer", img: team1 },
  { name: "Jane Smith", role: "UI/UX Designer", img: team2 },
  { name: "Alex Johnson", role: "AI Researcher", img: team3 },
];

const AboutUsPage: React.FC = () => {
  return (
    <div className="bg-black text-white min-h-screen">


      {/* Hero Section */}
      <section className="text-center py-20 px-6">
        <h1 className="text-5xl md:text-6xl font-extrabold bg-gradient-to-r from-cyan-400 via-blue-400 to-purple-500 text-transparent bg-clip-text leading-[1.1] pb-1">
          About Bhardwaj Innovations
        </h1>
        <p className="mt-4 text-gray-400 max-w-3xl mx-auto text-lg">
          We continuously explore the boundaries of technology — developing advanced AI systems, cloud computing architectures, and high-performance software designed to empower India’s next wave of innovation.
        </p>
      </section>

      {/* Founder Section */}
      <section className="max-w-6xl mx-auto px-6 py-16 flex flex-col md:flex-row items-center md:space-x-12">
        <div className="md:w-1/3 flex justify-center mb-6 md:mb-0">
          <Image src={founderImg} alt="Rahul Bhardwaj" className="rounded-2xl shadow-lg" />
        </div>
        <div className="md:w-2/3">
          <h2 className="text-4xl font-bold mb-2 text-cyan-400">Rahul Bhardwaj</h2>
          <p className="text-gray-300 mb-2">
            Founder & Lead Innovator
          </p>
          <p className="text-gray-400 mb-2">
            Education: B.Tech in Computer Science and Design from <span className="text-cyan-400">Dr. APJ Abdul Kalam Technical University, INDIA</span>
          </p>
          <p className="text-gray-400">
            Rahul is passionate about building software that empowers users and drives innovation. With expertise in full-stack development, UI/UX design, and AI research, he leads the team in creating cutting-edge products.
          </p>
        </div>
      </section>

      {/* About Computer Science Section */}
      <section className="bg-gray-900 py-16 px-6">
        <div className="max-w-5xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-6 text-purple-400">About Computer Science & Design</h2>
          <p className="text-gray-300 text-lg">
            Computer Science is the backbone of modern innovation. Our branch focuses on software engineering, AI, web and mobile development, cloud computing, and interactive design. Students gain hands-on experience and contribute to real-world projects, preparing them for a dynamic tech ecosystem.
          </p>
        </div>
      </section>

      {/* Dream Goals */}
      <section className="py-16 px-6">
        <div className="max-w-5xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-6 text-cyan-400">Our Vision & Goals</h2>
          <p className="text-gray-300 text-lg mb-4">
            Our mission is to revolutionize how technology impacts lives — from simplifying daily tasks with AI-powered apps to creating cloud-based solutions that empower businesses and individuals alike.
          </p>
          <p className="text-gray-400 text-lg">
            We aim to cultivate a culture of innovation, collaboration, and continuous learning. Our ultimate goal is to create products that make a meaningful difference in society and drive India’s next technological wave.
          </p>
        </div>
      </section>

      {/* Team Section */}
      <section className="bg-gray-900 py-16 px-6">
        <div className="max-w-6xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-12 text-purple-400">Our Team</h2>
          <div className="grid sm:grid-cols-1 md:grid-cols-3 gap-10">
            {teamMembers.map((member) => (
              <div key={member.name} className="bg-gray-800 p-6 rounded-2xl shadow-lg">
                <div className="mb-4 flex justify-center">
                  <Image src={member.img} alt={member.name} className="rounded-full w-32 h-32 object-cover shadow-md" />
                </div>
                <h3 className="text-xl font-bold mb-1">{member.name}</h3>
                <p className="text-gray-400">{member.role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Technologies Links */}
      <section className="py-16 px-6">
        <div className="max-w-5xl mx-auto text-center space-x-10">
          <a href="/our-technologies" className="text-white bg-cyan-500 hover:bg-cyan-900 px-4 py-2 rounded-2xl">Our Technologies</a>
          <a href="/researches" className="text-white bg-blue-700 hover:bg-blue-900 px-4 py-2 rounded-2xl">Researches</a>

        </div>
      </section>

    </div>
  );
};

export default AboutUsPage;
