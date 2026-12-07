
import React from "react";
import { motion } from "framer-motion";
import Navbar2 from "../Navbar/Navbar2";
import footer from "../Footer/Footer"
import Footer from "../Footer/Footer";

const courses = [
  {
    icon: "💻",
    title: "Web Development",
    description:
      "Learn HTML, CSS, JavaScript and modern frontend development to build responsive websites.",
    tags: ["HTML", "CSS", "JavaScript"],
    color: "bg-teal-50",
  },
  {
    icon: "⚛️",
    title: "MERN Stack Development",
    description:
      "Master full-stack development using MongoDB, Express, React and Node.js.",
    tags: ["MongoDB", "React", "Node.js"],
    color: "bg-yellow-50",
  },
  {
    icon: "🐍",
    title: "Python Programming",
    description:
      "Build strong programming fundamentals and explore real-world Python applications.",
    tags: ["Python", "Django", "Flask"],
    color: "bg-blue-50",
  },
  {
    icon: "☕",
    title: "Java Development",
    description:
      "Learn object-oriented programming, Java fundamentals and application development.",
    tags: ["Core Java", "OOP", "Spring"],
    color: "bg-orange-50",
  },
  {
    icon: "🎨",
    title: "UI/UX Design",
    description:
      "Understand user experience, interface design and create beautiful digital products.",
    tags: ["Figma", "Wireframes", "Design"],
    color: "bg-purple-50",
  },
  {
    icon: "📊",
    title: "Data Analytics",
    description:
      "Learn to analyze data, create meaningful insights and understand visualization tools.",
    tags: ["Python", "SQL", "Power BI"],
    color: "bg-pink-50",
  },
];

const features = [
  {
    icon: "👨‍🏫",
    title: "Expert Mentors",
    description:
      "Learn from experienced mentors who guide you throughout your learning journey.",
  },
  {
    icon: "🛠️",
    title: "Practical Projects",
    description:
      "Work on real-world projects and improve your technical problem-solving skills.",
  },
  {
    icon: "📚",
    title: "Structured Learning",
    description:
      "Follow organized learning paths designed to make complex topics easier.",
  },
  {
    icon: "🚀",
    title: "Career Development",
    description:
      "Build your portfolio and prepare for opportunities in the technology industry.",
  },
];

const steps = [
  {
    number: "01",
    title: "Learn",
    description: "Understand concepts through structured learning materials.",
  },
  {
    number: "02",
    title: "Practice",
    description: "Strengthen your knowledge with exercises and challenges.",
  },
  {
    number: "03",
    title: "Build",
    description: "Create practical projects and develop your portfolio.",
  },
  {
    number: "04",
    title: "Grow",
    description: "Develop your skills and prepare for your career.",
  },
];

const fadeUp = {
  hidden: { opacity: 0, y: 35 },
  visible: { opacity: 1, y: 0 },
};

const Service = () => {
  return (
    <div className="bg-white text-[#333333] overflow-hidden">
      <Navbar2/>
      {/* HERO SECTION */}
      <section className="bg-[#f7f8f7] relative">
        <div className="max-w-7xl mx-auto px-6 lg:px-10 py-20 lg:py-28 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">

          <motion.div
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            transition={{ duration: 0.7 }}
          >
            <span className="inline-block bg-[#e5f3ef] text-[#69a99a] px-5 py-2 rounded-full text-sm font-semibold mb-6">
              LEARN • BUILD • GROW
            </span>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight">
              Explore Our
              <span className="text-[#70ad9e]"> Learning </span>
              Services
            </h1>

            <p className="text-gray-600 text-lg mt-6 leading-8 max-w-xl">
              Unlock your potential with industry-relevant courses,
              practical projects and expert guidance. Build the skills
              that move your career forward.
            </p>

            <div className="flex flex-wrap gap-4 mt-9">
              <a
                href="#courses"
                className="bg-[#f5bb32] hover:bg-[#e9aa20] text-white px-8 py-4 rounded-xl font-semibold shadow-lg transition duration-300"
              >
                Explore Courses →
              </a>

              <a
                href="#why-us"
                className="border border-gray-300 hover:border-[#70ad9e] px-8 py-4 rounded-xl font-semibold transition duration-300"
              >
                Learn More
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="absolute bg-[#e5f3ef] rounded-full w-72 h-72 blur-3xl opacity-70 top-10 left-10"></div>

            <img 
              src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTaarGExp4_89WSrtkb0qvvPlbx642CQ7lQWJVq3L1hTdBWxW1S1aWz22pd&s=10"
              alt="Online learning illustration"
              className="relative w-full max-w-xl mx-auto rounded-lg"
            />
          </motion.div>

        </div>
      </section>

      {/* COURSE SECTION */}
      <section id="courses" className="py-24 px-6 lg:px-10">
        <div className="max-w-7xl mx-auto">

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            transition={{ duration: 0.6 }}
            className="text-center max-w-2xl mx-auto mb-16"
          >
            <span className="text-[#70ad9e] font-semibold tracking-widest text-sm">
              OUR PROGRAMS
            </span>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mt-4">
              Explore Our <span className="text-[#70ad9e]">Courses</span>
            </h2>

            <p className="text-gray-500 mt-5 leading-7">
              Discover learning programs designed to help you develop
              in-demand skills and achieve your professional goals.
            </p>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">

            {courses.map((course, index) => (
              <motion.div
                key={course.title}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ y: -8 }}
                className="border border-gray-100 rounded-2xl p-7 shadow-sm hover:shadow-xl transition-shadow duration-300 bg-white"
              >
                <div className={`${course.color} w-16 h-16 rounded-2xl flex items-center justify-center text-3xl`}>
                  {course.icon}
                </div>

                <h3 className="text-xl font-bold mt-6 mb-3">
                  {course.title}
                </h3>

                <p className="text-gray-500 leading-7 text-sm min-h-20">
                  {course.description}
                </p>

                <div className="flex flex-wrap gap-2 mt-5">
                  {course.tags.map((tag) => (
                    <span
                      key={tag}
                      className="bg-gray-100 text-gray-600 px-3 py-1 rounded-full text-xs font-medium"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <a
                  href="#contact"
                  className="inline-flex items-center gap-2 mt-7 text-[#70ad9e] font-semibold hover:text-[#4b9181] transition"
                >
                  Explore Program <span>→</span>
                </a>
              </motion.div>
            ))}

          </div>
        </div>
      </section>

      {/* WHY CHOOSE US */}
      <section id="why-us" className="bg-[#f7f8f7] py-24 px-6 lg:px-10">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center">

          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <span className="text-[#70ad9e] font-semibold tracking-widest text-sm">
              WHY CODE-HUB
            </span>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mt-4 leading-tight">
              Learn Skills That
              <span className="text-[#70ad9e]"> Create Opportunities</span>
            </h2>

            <p className="text-gray-500 mt-6 leading-8">
              We believe learning should be practical, engaging and
              focused on real-world applications. Our learning
              experience helps students move from understanding
              concepts to building meaningful projects.
            </p>

            <a
              href="#journey"
              className="inline-block mt-8 bg-[#f5bb32] text-white px-8 py-4 rounded-xl font-semibold shadow-md hover:bg-[#e9aa20] transition"
            >
              Discover Our Approach →
            </a>
          </motion.div>

          <div className="grid sm:grid-cols-2 gap-5">

            {features.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.12 }}
                className="bg-white p-7 rounded-2xl shadow-sm hover:shadow-lg transition"
              >
                <div className="text-3xl mb-5">
                  {feature.icon}
                </div>

                <h3 className="font-bold text-lg mb-3">
                  {feature.title}
                </h3>

                <p className="text-gray-500 text-sm leading-7">
                  {feature.description}
                </p>
              </motion.div>
            ))}

          </div>
        </div>
      </section>

      {/* LEARNING JOURNEY */}
      <section id="journey" className="py-24 px-6 lg:px-10">
        <div className="max-w-7xl mx-auto">

          <div className="text-center mb-16">
            <span className="text-[#70ad9e] font-semibold tracking-widest text-sm">
              YOUR LEARNING JOURNEY
            </span>

            <h2 className="text-3xl sm:text-4xl font-bold mt-4">
              From Learning to <span className="text-[#70ad9e]">Success</span>
            </h2>

            <p className="text-gray-500 mt-4">
              Four simple steps to transform your skills and knowledge.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">

            {steps.map((step, index) => (
              <motion.div
                key={step.number}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.15 }}
                className="relative text-center p-8 rounded-2xl bg-[#f7f8f7]"
              >
                <div className="text-5xl font-bold text-[#70ad9e] opacity-30">
                  {step.number}
                </div>

                <h3 className="text-xl font-bold mt-5">
                  {step.title}
                </h3>

                <p className="text-gray-500 text-sm leading-7 mt-3">
                  {step.description}
                </p>
              </motion.div>
            ))}

          </div>
        </div>
      </section>

      {/* CTA SECTION */}
      <section id="contact" className="px-6 lg:px-10 pb-24">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-7xl mx-auto bg-[#70ad9e] rounded-3xl px-8 py-16 lg:py-20 text-center text-white"
        >
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold">
            Ready to Start Your Learning Journey?
          </h2>

          <p className="text-white/85 mt-5 max-w-2xl mx-auto leading-8">
            Take the next step towards your goals. Explore our programs
            and start building the skills for your future.
          </p>

          <a
            href="/cont"
            className="inline-block mt-9 bg-[#f5bb32] hover:bg-[#e9aa20] text-white px-9 py-4 rounded-xl font-bold shadow-lg transition duration-300"
          >
            Get Started Today →
          </a>
        </motion.div>
      </section>

      <Footer/>
    </div>
    
  );
};

export default Service;
