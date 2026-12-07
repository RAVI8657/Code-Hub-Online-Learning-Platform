
import React from "react";
import { motion } from "framer-motion";
import Navbar2 from "../Navbar/Navbar2";
import Footer from "../Footer/Footer";

const leaders = [
  {
    name: "Alex Morgan",
    role: "Founder & CEO",
    image: "https://randomuser.me/api/portraits/men/32.jpg",
    description:
      "Passionate about building learning experiences and helping people grow through technology.",
  },
  {
    name: "Sophia Williams",
    role: "Head of Education",
    image: "https://randomuser.me/api/portraits/women/44.jpg",
    description:
      "Focused on creating structured learning programs and delivering quality education.",
  },
  {
    name: "Daniel Smith",
    role: "Technical Lead",
    image: "https://randomuser.me/api/portraits/men/75.jpg",
    description:
      "Dedicated to modern technologies, software development and practical learning.",
  },
];

const mentors = [
  {
    name: "Olivia Johnson",
    role: "Frontend Developer Mentor",
    image: "https://randomuser.me/api/portraits/women/68.jpg",
    skill: "React.js",
  },
  {
    name: "James Anderson",
    role: "Backend Developer Mentor",
    image: "https://randomuser.me/api/portraits/men/46.jpg",
    skill: "Node.js",
  },
  {
    name: "Emma Davis",
    role: "UI/UX Design Mentor",
    image: "https://randomuser.me/api/portraits/women/65.jpg",
    skill: "UI/UX Design",
  },
  {
    name: "William Brown",
    role: "Python Developer Mentor",
    image: "https://randomuser.me/api/portraits/men/52.jpg",
    skill: "Python",
  },
];

const culture = [
  {
    icon: "🤝",
    title: "Teamwork",
    description:
      "We believe great ideas come from collaboration and sharing knowledge.",
  },
  {
    icon: "💡",
    title: "Innovation",
    description:
      "We encourage creativity and explore new ways to make learning better.",
  },
  {
    icon: "🚀",
    title: "Growth",
    description:
      "We continuously learn, improve and inspire each other to achieve more.",
  },
];

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0 },
};

const Our = () => {
  return (
    <div className="bg-white text-[#333333] overflow-hidden">
      <Navbar2/>

      {/* HERO SECTION */}
      <section className="bg-[#f7f8f7]">
        <div className="max-w-7xl mx-auto px-6 lg:px-10 py-20 lg:py-28 grid lg:grid-cols-2 gap-12 items-center">

          <motion.div
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            transition={{ duration: 0.7 }}
          >
            <span className="inline-block bg-[#e5f3ef] text-[#70ad9e] px-5 py-2 rounded-full text-sm font-semibold">
              MEET OUR TEAM
            </span>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight mt-6">
              The People Behind
              <span className="text-[#70ad9e]"> CODE-HUB</span>
            </h1>

            <p className="text-gray-600 text-lg leading-8 mt-6 max-w-xl">
              Great learning experiences are created by passionate
              people. Meet the team dedicated to sharing knowledge,
              inspiring creativity and helping learners build their
              future in technology.
            </p>

            <a
              href="#team"
              className="inline-block mt-9 bg-[#f5bb32] hover:bg-[#e9aa20] text-white px-8 py-4 rounded-xl font-semibold shadow-lg transition"
            >
              Meet Our Team →
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="absolute w-72 h-72 bg-[#e5f3ef] blur-3xl rounded-full top-10 left-10"></div>

            <img
              src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQTITZl-a8k3_XqP7-LqgsFvJdPeqJemt8XYQ4-oa8_WeU80ezFNNQ0qgQ&s=10"
              alt="Team collaboration illustration"
              className="relative w-full max-w-xl mx-auto rounded-lg"
            />
          </motion.div>

        </div>
      </section>

      {/* INTRODUCTION */}
      <section className="py-20 px-6 lg:px-10">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeUp}
          transition={{ duration: 0.7 }}
          className="max-w-3xl mx-auto text-center"
        >
          <span className="text-[#70ad9e] font-semibold tracking-widest text-sm">
            ONE TEAM, ONE VISION
          </span>

          <h2 className="text-3xl sm:text-4xl font-bold mt-5">
            Together We Make Learning
            <span className="text-[#70ad9e]"> Better</span>
          </h2>

          <p className="text-gray-500 leading-8 mt-6">
            At CODE-HUB, our team brings together different skills,
            ideas and perspectives. From developing learning
            experiences to guiding students, every team member
            contributes towards creating an engaging technology
            learning environment.
          </p>
        </motion.div>
      </section>

      {/* LEADERSHIP TEAM */}
      <section id="team" className="bg-[#f7f8f7] py-24 px-6 lg:px-10">
        <div className="max-w-7xl mx-auto">

          <div className="text-center mb-16">
            <span className="text-[#70ad9e] font-semibold tracking-widest text-sm">
              OUR LEADERSHIP
            </span>

            <h2 className="text-3xl sm:text-4xl font-bold mt-4">
              Meet Our <span className="text-[#70ad9e]">Leaders</span>
            </h2>

            <p className="text-gray-500 mt-5 max-w-2xl mx-auto">
              The people who guide our vision and help shape
              the future of CODE-HUB.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-9">

            {leaders.map((person, index) => (
              <motion.div
                key={person.name}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.15 }}
                whileHover={{ y: -8 }}
                className="bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition"
              >
                <div className="bg-[#e5f3ef] pt-9 flex justify-center">
                  <img
                    src={person.image}
                    alt={person.name}
                    className="w-48 h-48 object-cover rounded-full border-8 border-white shadow-md"
                  />
                </div>

                <div className="p-7 text-center">
                  <h3 className="text-xl font-bold">
                    {person.name}
                  </h3>

                  <p className="text-[#70ad9e] font-semibold text-sm mt-2">
                    {person.role}
                  </p>

                  <p className="text-gray-500 text-sm leading-7 mt-4">
                    {person.description}
                  </p>

                  <div className="flex justify-center gap-3 mt-6">
                    <a
                      href="#team"
                      aria-label="LinkedIn profile"
                      className="w-10 h-10 rounded-full bg-[#e5f3ef] text-[#70ad9e] flex items-center justify-center font-bold hover:bg-[#70ad9e] hover:text-white transition"
                    >
                      in
                    </a>

                    <a
                      href="#team"
                      aria-label="Social profile"
                      className="w-10 h-10 rounded-full bg-[#e5f3ef] text-[#70ad9e] flex items-center justify-center font-bold hover:bg-[#70ad9e] hover:text-white transition"
                    >
                      X
                    </a>
                  </div>
                </div>
              </motion.div>
            ))}

          </div>
        </div>
      </section>

      {/* MENTORS */}
      <section className="py-24 px-6 lg:px-10">
        <div className="max-w-7xl mx-auto">

          <div className="text-center mb-16">
            <span className="text-[#70ad9e] font-semibold tracking-widest text-sm">
              OUR EXPERTS
            </span>

            <h2 className="text-3xl sm:text-4xl font-bold mt-4">
              Meet Our <span className="text-[#70ad9e]">Mentors</span>
            </h2>

            <p className="text-gray-500 mt-5 max-w-2xl mx-auto">
              Learn from passionate technology professionals
              who believe in sharing knowledge and building skills.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-7">

            {mentors.map((person, index) => (
              <motion.div
                key={person.name}
                initial={{ opacity: 0, y: 35 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.12 }}
                whileHover={{ y: -7 }}
                className="border border-gray-100 rounded-2xl p-6 text-center hover:shadow-xl transition"
              >
                <img
                  src={person.image}
                  alt={person.name}
                  className="w-36 h-36 rounded-full object-cover mx-auto border-4 border-[#e5f3ef]"
                />

                <h3 className="font-bold text-lg mt-6">
                  {person.name}
                </h3>

                <p className="text-[#70ad9e] text-sm font-semibold mt-2">
                  {person.role}
                </p>

                <span className="inline-block mt-5 bg-[#f7f8f7] text-gray-600 px-4 py-2 rounded-full text-xs font-medium">
                  {person.skill}
                </span>
              </motion.div>
            ))}

          </div>
        </div>
      </section>

      {/* TEAM CULTURE */}
      <section className="bg-[#f7f8f7] py-24 px-6 lg:px-10">
        <div className="max-w-7xl mx-auto">

          <div className="text-center mb-16">
            <span className="text-[#70ad9e] font-semibold tracking-widest text-sm">
              OUR CULTURE
            </span>

            <h2 className="text-3xl sm:text-4xl font-bold mt-4">
              What Makes Us <span className="text-[#70ad9e]">Different?</span>
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">

            {culture.map((item, index) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.15 }}
                className="bg-white p-9 rounded-2xl text-center shadow-sm hover:shadow-lg transition"
              >
                <div className="text-5xl">
                  {item.icon}
                </div>

                <h3 className="font-bold text-xl mt-6">
                  {item.title}
                </h3>

                <p className="text-gray-500 leading-7 text-sm mt-4">
                  {item.description}
                </p>
              </motion.div>
            ))}

          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="px-6 lg:px-10 py-24">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-7xl mx-auto bg-[#70ad9e] rounded-3xl px-8 py-16 lg:py-20 text-center text-white"
        >
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold">
            Let's Build Something Great Together
          </h2>

          <p className="text-white/85 mt-6 max-w-2xl mx-auto leading-8">
            Join the CODE-HUB learning community and become
            part of a journey driven by knowledge, innovation
            and continuous growth.
          </p>

          <a
            href="/cont"
            className="inline-block mt-9 bg-[#f5bb32] hover:bg-[#e9aa20] px-9 py-4 rounded-xl font-bold shadow-lg transition"
          >
            Connect With Us →
          </a>
        </motion.div>
      </section>
      <Footer/>
    </div>
  );
};

export default Our;
