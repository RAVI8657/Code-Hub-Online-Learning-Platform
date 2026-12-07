
import React, { useState } from "react";
import { motion } from "framer-motion";
import Navbar2 from "../Navbar/Navbar2";
import Footer from "../Footer/Footer";

const contactInfo = [
  {
    icon: "📧",
    title: "Email Us",
    value: "support@codehub.com",
    description: "Send us your questions anytime.",
  },
  {
    icon: "📞",
    title: "Call Us",
    value: "+91 98765 43210",
    description: "Connect with our support team.",
  },
  {
    icon: "📍",
    title: "Our Location",
    value: "India",
    description: "Connect with us from anywhere.",
  },
];

const faqs = [
  {
    question: "What is CODE-HUB?",
    answer:
      "CODE-HUB is an online learning platform designed to help learners develop programming and technology skills.",
  },
  {
    question: "How can I enroll in a course?",
    answer:
      "Explore our Services page, select a learning program and contact our team for enrollment information.",
  },
  {
    question: "Are the courses suitable for beginners?",
    answer:
      "Yes. Our learning programs are designed to help beginners understand concepts and gradually develop practical skills.",
  },
  {
    question: "How can I get technical support?",
    answer:
      "You can contact our support team using the contact form or the email information provided on this page.",
  },
];

const fadeUp = {
  hidden: { opacity: 0, y: 35 },
  visible: { opacity: 1, y: 0 },
};

const Cont = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const [submitted, setSubmitted] = useState(false);

  const [openFaq, setOpenFaq] = useState(0);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    setSubmitted(true);

    setFormData({
      name: "",
      email: "",
      subject: "",
      message: "",
    });
  };

  return (
    <div className="bg-white text-[#333333] overflow-hidden">
      <Navbar2/>

      {/* HERO SECTION */}
      <section className="bg-[#f7f8f7]">
        <div className="max-w-7xl mx-auto px-6 lg:px-10 py-20 lg:py-24 grid lg:grid-cols-2 gap-12 items-center">

          <motion.div
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            transition={{ duration: 0.7 }}
          >
            <span className="inline-block bg-[#e5f3ef] text-[#70ad9e] px-5 py-2 rounded-full text-sm font-semibold">
              CONTACT CODE-HUB
            </span>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight mt-6">
              Let's Start a
              <span className="text-[#70ad9e]"> Conversation</span>
            </h1>

            <p className="text-gray-600 text-lg leading-8 mt-6 max-w-xl">
              Have questions about our courses, learning programs
              or services? We are here to help you. Reach out to
              our team and let's make your learning journey easier.
            </p>

            <a
              href="#contact-form"
              className="inline-block mt-9 bg-[#f5bb32] hover:bg-[#e9aa20] text-white px-8 py-4 rounded-xl font-semibold shadow-lg transition"
            >
              Get In Touch →
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
          >
            <img
              src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcROeOyzL7X9siPuX1TCM8VTl3MUYQIJ_MTq312ZdOdeZ7MVDbDSqXMOf-4&s=10"
              alt="Contact support illustration"
              className="w-full max-w-xl mx-auto rounded-lg"
            />
          </motion.div>

        </div>
      </section>

      {/* CONTACT INFORMATION */}
      <section className="py-20 px-6 lg:px-10">
        <div className="max-w-7xl mx-auto">

          <div className="text-center mb-14">
            <span className="text-[#70ad9e] font-semibold tracking-widest text-sm">
              GET IN TOUCH
            </span>

            <h2 className="text-3xl sm:text-4xl font-bold mt-4">
              We'd Love to <span className="text-[#70ad9e]">Hear From You</span>
            </h2>

            <p className="text-gray-500 mt-5">
              Choose the best way to connect with our team.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-7">

            {contactInfo.map((item, index) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.15 }}
                whileHover={{ y: -7 }}
                className="border border-gray-100 rounded-2xl p-8 text-center shadow-sm hover:shadow-xl transition"
              >
                <div className="w-16 h-16 bg-[#e5f3ef] rounded-2xl flex items-center justify-center text-3xl mx-auto">
                  {item.icon}
                </div>

                <h3 className="font-bold text-xl mt-6">
                  {item.title}
                </h3>

                <p className="text-[#70ad9e] font-semibold mt-3">
                  {item.value}
                </p>

                <p className="text-gray-500 text-sm mt-3">
                  {item.description}
                </p>
              </motion.div>
            ))}

          </div>
        </div>
      </section>

      {/* CONTACT FORM */}
      <section
        id="contact-form"
        className="bg-[#f7f8f7] py-24 px-6 lg:px-10"
      >
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-14 items-start">

          {/* LEFT CONTENT */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <span className="text-[#70ad9e] font-semibold tracking-widest text-sm">
              SEND US A MESSAGE
            </span>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mt-5 leading-tight">
              Have a Question?
              <span className="text-[#70ad9e]"> Let's Talk.</span>
            </h2>

            <p className="text-gray-500 leading-8 mt-6">
              Whether you are looking for the right course,
              need assistance with enrollment or simply want
              to learn more about CODE-HUB, our team is ready
              to hear from you.
            </p>

            <div className="mt-10 space-y-6">

              <div className="flex gap-4 items-center">
                <div className="w-12 h-12 shrink-0 rounded-xl bg-[#e5f3ef] flex items-center justify-center text-xl">
                  ✉️
                </div>

                <div>
                  <h4 className="font-bold">Email Support</h4>
                  <p className="text-gray-500 text-sm">
                    support@codehub.com
                  </p>
                </div>
              </div>

              <div className="flex gap-4 items-center">
                <div className="w-12 h-12 shrink-0 rounded-xl bg-[#e5f3ef] flex items-center justify-center text-xl">
                  🌐
                </div>

                <div>
                  <h4 className="font-bold">Online Learning</h4>
                  <p className="text-gray-500 text-sm">
                    Learn from anywhere, anytime.
                  </p>
                </div>
              </div>

            </div>
          </motion.div>

          {/* RIGHT FORM */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="bg-white rounded-3xl p-7 sm:p-10 shadow-sm"
          >
            <h3 className="text-2xl font-bold">
              Send a Message
            </h3>

            <p className="text-gray-500 text-sm mt-3 mb-8">
              Fill in the details below and we'll get back to you.
            </p>

            {submitted && (
              <div
                role="status"
                className="bg-green-50 text-green-700 p-4 rounded-xl mb-6 text-sm font-medium"
              >
                Thank you! Your message has been submitted successfully.
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-6">

              <div>
                <label className="block text-sm font-semibold mb-2">
                  Full Name
                </label>

                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Enter your full name"
                  required
                  className="w-full border border-gray-200 rounded-xl px-5 py-4 outline-none focus:border-[#70ad9e] focus:ring-2 focus:ring-[#70ad9e]/20 transition"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold mb-2">
                  Email Address
                </label>

                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Enter your email"
                  required
                  className="w-full border border-gray-200 rounded-xl px-5 py-4 outline-none focus:border-[#70ad9e] focus:ring-2 focus:ring-[#70ad9e]/20 transition"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold mb-2">
                  Subject
                </label>

                <input
                  type="text"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  placeholder="What is your enquiry about?"
                  required
                  className="w-full border border-gray-200 rounded-xl px-5 py-4 outline-none focus:border-[#70ad9e] focus:ring-2 focus:ring-[#70ad9e]/20 transition"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold mb-2">
                  Your Message
                </label>

                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  rows="5"
                  placeholder="Write your message here..."
                  required
                  className="w-full border border-gray-200 rounded-xl px-5 py-4 outline-none focus:border-[#70ad9e] focus:ring-2 focus:ring-[#70ad9e]/20 transition resize-none"
                ></textarea>
              </div>

              <button
                type="submit"
                className="w-full bg-[#f5bb32] hover:bg-[#e9aa20] text-white font-bold py-4 rounded-xl shadow-md transition duration-300"
              >
                Send Message →
              </button>

            </form>
          </motion.div>

        </div>
      </section>

      {/* FAQ SECTION */}
      <section className="py-24 px-6 lg:px-10">
        <div className="max-w-4xl mx-auto">

          <div className="text-center mb-14">
            <span className="text-[#70ad9e] font-semibold tracking-widest text-sm">
              FAQ
            </span>

            <h2 className="text-3xl sm:text-4xl font-bold mt-4">
              Frequently Asked <span className="text-[#70ad9e]">Questions</span>
            </h2>

            <p className="text-gray-500 mt-5">
              Find answers to some common questions about CODE-HUB.
            </p>
          </div>

          <div className="space-y-4">

            {faqs.map((faq, index) => (
              <motion.div
                key={faq.question}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="border border-gray-100 rounded-2xl overflow-hidden shadow-sm"
              >
                <button
                  type="button"
                  onClick={() =>
                    setOpenFaq(openFaq === index ? -1 : index)
                  }
                  aria-expanded={openFaq === index}
                  className="w-full flex justify-between items-center text-left p-6 font-semibold hover:bg-[#f7f8f7] transition"
                >
                  <span>{faq.question}</span>

                  <span className="text-[#70ad9e] text-2xl ml-4">
                    {openFaq === index ? "−" : "+"}
                  </span>
                </button>

                <motion.div
                  initial={false}
                  animate={{
                    height: openFaq === index ? "auto" : 0,
                    opacity: openFaq === index ? 1 : 0,
                  }}
                  className="overflow-hidden"
                >
                  <p className="px-6 pb-6 text-gray-500 text-sm leading-7">
                    {faq.answer}
                  </p>
                </motion.div>
              </motion.div>
            ))}

          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="px-6 lg:px-10 pb-24">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-7xl mx-auto bg-[#70ad9e] rounded-3xl px-8 py-16 lg:py-20 text-center text-white"
        >
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold">
            Let's Build Your Future Together
          </h2>

          <p className="text-white/85 mt-6 max-w-2xl mx-auto leading-8">
            Have a dream to learn something new? Start your journey
            with CODE-HUB and take the next step towards your goals.
          </p>

          <a
            href="/service"
            className="inline-block mt-9 bg-[#f5bb32] hover:bg-[#e9aa20] px-9 py-4 rounded-xl font-bold shadow-lg transition"
          >
            Explore Our Courses →
          </a>
        </motion.div>
      </section>
      <Footer/>
    </div>
  );
};

export default Cont;
