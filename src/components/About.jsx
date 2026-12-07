
import React from "react";
import { motion } from "framer-motion";
import Navbar2 from "../Navbar/Navbar2";
import Footer from "../Footer/Footer";

const values = [
  {
    icon: "🎯",
    title: "Quality Education",
    description:
      "We focus on delivering structured, easy-to-understand and industry-relevant learning experiences.",
  },
  {
    icon: "💡",
    title: "Innovation",
    description:
      "We encourage creative thinking, problem-solving and exploring new technologies.",
  },
  {
    icon: "🤝",
    title: "Collaboration",
    description:
      "We believe learning becomes more powerful when students share ideas and work together.",
  },
  {
    icon: "🚀",
    title: "Continuous Growth",
    description:
      "We inspire learners to keep improving their technical skills and achieve their goals.",
  },
];

const benefits = [
  {
    icon: "📚",
    title: "Structured Learning",
    description:
      "Learn complex technologies through organized lessons and practical explanations.",
  },
  {
    icon: "💻",
    title: "Hands-on Experience",
    description:
      "Turn theoretical knowledge into practical skills through real-world projects.",
  },
  {
    icon: "👨‍🏫",
    title: "Expert Guidance",
    description:
      "Get guidance and support to improve your understanding of modern technologies.",
  },
  {
    icon: "🌍",
    title: "Career-Oriented Skills",
    description:
      "Develop technical knowledge and confidence for opportunities in the IT industry.",
  },
];

const process = [
  {
    number: "01",
    title: "Discover",
    description:
      "Explore different technologies and find the learning path that interests you.",
  },
  {
    number: "02",
    title: "Learn",
    description:
      "Understand concepts through structured lessons and guided learning.",
  },
  {
    number: "03",
    title: "Practice",
    description:
      "Improve your skills by solving problems and working on practical projects.",
  },
  {
    number: "04",
    title: "Achieve",
    description:
      "Build confidence, develop your portfolio and move towards your career goals.",
  },
];

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0 },
};

const About = () => {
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
              ABOUT CODE-HUB
            </span>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight mt-6">
              Empowering Minds
              <span className="text-[#70ad9e]"> Through Technology</span>
            </h1>

            <p className="text-gray-600 text-lg leading-8 mt-6 max-w-xl">
              At CODE-HUB, we believe that technology education should
              be accessible, practical and inspiring. Our goal is to
              help learners develop the skills and confidence to
              succeed in the digital world.
            </p>

            <div className="flex flex-wrap gap-4 mt-9">
              <a
                href="/services"
                className="bg-[#f5bb32] hover:bg-[#e9aa20] text-white px-8 py-4 rounded-xl font-semibold shadow-lg transition"
              >
                Explore Services →
              </a>

              <a
                href="#our-story"
                className="border border-gray-300 hover:border-[#70ad9e] px-8 py-4 rounded-xl font-semibold transition"
              >
                Our Story
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="absolute w-72 h-72 bg-[#e5f3ef] blur-3xl rounded-full top-10 left-10"></div>

            <img
              src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSnaA764W0hrw-pGDzFE_Difo9C0tOuk962h_q2LTkcmBsOAK3jhpRf_t4&s=10"
              alt="Students learning online"
              className="relative w-full max-w-xl mx-auto rounded-lg"
            />
          </motion.div>

        </div>
      </section>

      {/* WHO WE ARE */}
      <section id="our-story" className="py-24 px-6 lg:px-10">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center">

          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="relative"
          >
            <img
              src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=1000&q=85"
              alt="Students collaborating and learning"
              className="w-full h-[420px] object-cover rounded-3xl shadow-xl"
            />

            <div className="absolute -bottom-7 -right-3 sm:-right-7 bg-[#70ad9e] text-white p-7 rounded-2xl shadow-lg">
              <p className="text-3xl font-bold">Learn.</p>
              <p className="text-3xl font-bold">Build.</p>
              <p className="text-3xl font-bold">Grow.</p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <span className="text-[#70ad9e] font-semibold tracking-widest text-sm">
              WHO WE ARE
            </span>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mt-4 leading-tight">
              Making Technology
              <span className="text-[#70ad9e]"> Learning Simple</span>
            </h2>

            <p className="text-gray-500 leading-8 mt-6">
              CODE-HUB is an online learning platform designed to
              help students, beginners and aspiring developers
              explore the world of technology.
            </p>

            <p className="text-gray-500 leading-8 mt-4">
              From programming fundamentals to modern full-stack
              development, we aim to provide learning experiences
              that connect technical knowledge with practical
              applications.
            </p>

            <p className="text-gray-500 leading-8 mt-4">
              Our focus is to create an environment where curiosity
              becomes knowledge and knowledge becomes real-world skills.
            </p>

            <a
              href="/services"
              className="inline-block mt-8 text-[#70ad9e] font-bold hover:text-[#4b9181] transition"
            >
              Discover Our Programs →
            </a>
          </motion.div>

        </div>
      </section>

      {/* MISSION AND VISION */}
      <section className="bg-[#f7f8f7] py-24 px-6 lg:px-10">
        <div className="max-w-7xl mx-auto">

          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-[#70ad9e] font-semibold tracking-widest text-sm">
              OUR PURPOSE
            </span>

            <h2 className="text-3xl sm:text-4xl font-bold mt-4">
              Mission & <span className="text-[#70ad9e]">Vision</span>
            </h2>

            <p className="text-gray-500 mt-5 leading-7">
              Everything we do is driven by our commitment to making
              technology education meaningful and accessible.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">

            <motion.div
              initial={{ opacity: 0, y: 35 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-white rounded-3xl p-9 lg:p-12 shadow-sm hover:shadow-xl transition"
            >
              <div className="w-16 h-16 bg-[#e5f3ef] rounded-2xl flex items-center justify-center text-3xl">
                🎯
              </div>

              <h3 className="text-2xl font-bold mt-7">
                Our Mission
              </h3>

              <p className="text-gray-500 leading-8 mt-5">
                To make quality technology education accessible
                to everyone by providing practical learning,
                structured courses and opportunities to develop
                skills that matter in the digital world.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 35 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="bg-white rounded-3xl p-9 lg:p-12 shadow-sm hover:shadow-xl transition"
            >
              <div className="w-16 h-16 bg-yellow-50 rounded-2xl flex items-center justify-center text-3xl">
                🔭
              </div>

              <h3 className="text-2xl font-bold mt-7">
                Our Vision
              </h3>

              <p className="text-gray-500 leading-8 mt-5">
                To become a trusted learning destination where
                aspiring developers and technology enthusiasts
                can transform their curiosity into knowledge,
                creativity and professional growth.
              </p>
            </motion.div>

          </div>
        </div>
      </section>

      {/* CORE VALUES */}
      <section className="py-24 px-6 lg:px-10">
        <div className="max-w-7xl mx-auto">

          <div className="text-center mb-16">
            <span className="text-[#70ad9e] font-semibold tracking-widest text-sm">
              WHAT DEFINES US
            </span>

            <h2 className="text-3xl sm:text-4xl font-bold mt-4">
              Our Core <span className="text-[#70ad9e]">Values</span>
            </h2>

            <p className="text-gray-500 mt-5 max-w-2xl mx-auto">
              The principles that guide our approach to education,
              technology and student development.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-7">

            {values.map((item, index) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 35 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.12 }}
                whileHover={{ y: -8 }}
                className="border border-gray-100 p-8 rounded-2xl hover:shadow-xl transition bg-white"
              >
                <div className="w-16 h-16 bg-[#e5f3ef] rounded-2xl flex items-center justify-center text-3xl">
                  {item.icon}
                </div>

                <h3 className="font-bold text-xl mt-6">
                  {item.title}
                </h3>

                <p className="text-gray-500 text-sm leading-7 mt-4">
                  {item.description}
                </p>
              </motion.div>
            ))}

          </div>
        </div>
      </section>

      {/* WHY CODE HUB */}
      <section className="bg-[#f7f8f7] py-24 px-6 lg:px-10">
        <div className="max-w-7xl mx-auto">

          <div className="text-center mb-16">
            <span className="text-[#70ad9e] font-semibold tracking-widest text-sm">
              THE CODE-HUB ADVANTAGE
            </span>

            <h2 className="text-3xl sm:text-4xl font-bold mt-4">
              Why Learn With <span className="text-[#70ad9e]">Us?</span>
            </h2>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-7">

            {benefits.map((item, index) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.12 }}
                className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-lg transition"
              >
                <div className="text-4xl mb-6">
                  {item.icon}
                </div>

                <h3 className="font-bold text-lg">
                  {item.title}
                </h3>

                <p className="text-gray-500 text-sm leading-7 mt-4">
                  {item.description}
                </p>
              </motion.div>
            ))}

          </div>
        </div>
      </section>

      {/* LEARNING JOURNEY */}
      <section className="py-24 px-6 lg:px-10">
        <div className="max-w-7xl mx-auto">

          <div className="text-center mb-16">
            <span className="text-[#70ad9e] font-semibold tracking-widest text-sm">
              HOW WE HELP YOU GROW
            </span>

            <h2 className="text-3xl sm:text-4xl font-bold mt-4">
              Your Journey With <span className="text-[#70ad9e]">CODE-HUB</span>
            </h2>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-7">

            {process.map((item, index) => (
              <motion.div
                key={item.number}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.15 }}
                className="bg-[#f7f8f7] rounded-2xl p-8 text-center"
              >
                <div className="text-5xl font-bold text-[#70ad9e]/40">
                  {item.number}
                </div>

                <h3 className="text-xl font-bold mt-5">
                  {item.title}
                </h3>

                <p className="text-gray-500 text-sm leading-7 mt-3">
                  {item.description}
                </p>
              </motion.div>
            ))}

          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="px-6 lg:px-10 pb-24">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-7xl mx-auto bg-[#70ad9e] rounded-3xl px-8 py-16 lg:py-20 text-center text-white"
        >
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold">
            Your Future Starts With Learning
          </h2>

          <p className="text-white/85 mt-6 max-w-2xl mx-auto leading-8">
            Join CODE-HUB and take your first step towards
            building technical skills, creating projects and
            achieving your goals.
          </p>

          <a
            href="/service"
            className="inline-block mt-9 bg-[#f5bb32] hover:bg-[#e9aa20] px-9 py-4 rounded-xl font-bold shadow-lg transition"
          >
            Start Learning Today →
          </a>
        </motion.div>
      </section>
      <Footer/>
    </div>
  );
};

export default About;
