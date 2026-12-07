import React from "react";
import BannerPng from "../../assets/banner.png";
import { motion } from "framer-motion";

const Banner2 = () => {
  return (
    <section>
      <div className="container py-14 md:py-24 grid grid-cols-1 md:grid-cols-2 gap-8 space-y-6 md:space-y-0">
        {/* Banner Text */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          className="flex flex-col justify-center"
        >
          <div className="text-center md:text-left space-y-4 lg:max-w-[450px]">
            <h1 className="text-4xl font-bold !leading-snug">
              Connect With Our Community to Start your Journey
            </h1>
            <p className="text-dark2">
          <p>A community provides support, knowledge, and networking opportunities. 
          By engaging with others, asking questions, sharing insights, and collaborating,
            you gain valuable experience.</p>
       <p> It’s all about building relationships, learning from peers and mentors, and creating opportunities that lead to success.
         Are you looking for a specific kind of community to join? 🚀</p>
            </p>
            <a
              href="https://www.linkedin.com/in/ravi-sinha-178084256/"
              className="primary-btn !mt-8"
            >
              Let's Connect
            </a>
          </div>
        </motion.div>
        {/* Banner Image */}
        <div className="flex justify-center items-center">
          <motion.img
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            src={BannerPng}
            alt=""
            className="w-[350px] md:max-w-[450px] object-cover drop-shadow"
          />
        </div>
      </div>
    </section>
  );
};

export default Banner2;
