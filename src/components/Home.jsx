



import React from "react";
import { motion } from "framer-motion";
import { FaLinkedin, FaGithub, FaInstagram } from "react-icons/fa";
import { LuArrowDown } from "react-icons/lu";
import { BsChevronDown } from "react-icons/bs";

export default function Home() {
    return (
        <section
            id="home"
            className="min-h-screen flex items-center px-6 md:px-20 lg:px-32 bg-[#fafafa]"
        >
            <br /><br /><br />
            <div className="w-full grid grid-cols-1 md:grid-cols-2 gap-10 items-center">

                {/* LEFT CONTENT */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    className="flex flex-col space-y-6"
                >
                    <br /><br /><br /><br />

                    <h1 className="text-4xl md:text-6xl flex items-center gap-4 text-black">
                        Hi, I am Arya
                        <motion.span
                            animate={{ rotate: [0, 20, 0, 20, 0] }}
                            transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
                            className="inline-block origin-bottom ml-2"
                        >
                            👋
                        </motion.span>
                    </h1>

                    <p className="text-lg text-gray-700 flex items-center gap-3">
                        <span className="w-10 h-[2px] bg-gray-400"></span>
                        Java Full-Stack Developer
                    </p>

                    <p className="text-gray-600 leading-relaxed max-w-lg">
                        Hi, I’m Arya — a passionate Java Full Stack Developer currently
                        pursuing full-stack development with a strong foundation in
                        modern front-end technologies like React and JavaScript. I’m also
                        expanding my backend skills with Java, Spring Boot, and REST APIs.
                    </p>
                    <br /><br />
                    <div className="flex space-x-5 text-blue-600 text-3xl" >
                        <a href="https://github.com/aryamk28/html_example">
                            <FaGithub />
                        </a>
                        <a href="https://www.instagram.com/__aryyyaa/?hl=en">
                            <FaInstagram />
                        </a>
                        <a
                            href="https://www.linkedin.com/in/arya-m-k-1998aa320/"
                            target="_blank"
                            rel="noopener noreferrer"
                        >
                            <FaLinkedin />
                        </a>
                    </div>
                    <br /><br />

                    {/* BUTTON */}
                    <a
                        href="https://wa.me/918138860620?text=Hi%20I%20visited%20your%20portfolio%20and%20would%20like%20to%20connect."
                        target="_blank"
                        rel="noopener noreferrer"
                        className="bg-blue-600 hover:bg-blue-700 text-white font-medium py-3 px-14 rounded-xl transition w-fit"
                    >
                        Say Hello
                    </a>


                    <br /><br />


                </motion.div>


                <motion.div
                    initial={{ opacity: 0, scale: 0.7, rotate: -5 }}
                    animate={{ opacity: 1, scale: 1, rotate: 0 }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                    className="relative w-72 h-72 md:w-80 md:h-80 flex items-center justify-center"
                >
                    {/* CONTINUOUS MORPHING + GLOWING + MOVING BORDER */}
                    <motion.div
                        animate={{
                            rotate: 360,
                            scale: [1, 1.05, 0.98, 1.04, 1],
                            borderRadius: [
                                "45% 55% 60% 40% / 60% 40% 45% 55%",
                                "60% 40% 50% 50% / 55% 45% 60% 40%",
                                "50% 65% 40% 60% / 40% 60% 55% 45%",
                                "35% 65% 55% 45% / 50% 65% 35% 65%",
                                "55% 45% 65% 35% / 45% 55% 60% 40%",
                            ],
                            y: [0, -12, 0, 12, 0],
                            boxShadow: [
                                "0 0 20px rgba(99,102,241,0.4)",
                                "0 0 40px rgba(236,72,153,0.7)",
                                "0 0 25px rgba(59,130,246,0.5)",
                                "0 0 15px rgba(236,72,153,0.4)",
                                "0 0 30px rgba(139,92,246,0.6)"
                            ]
                        }}
                        transition={{
                            repeat: Infinity,
                            duration: 8,
                            ease: "easeInOut"
                        }}
                        className="absolute w-full h-full p-[5px] z-0
               bg-gradient-to-tr from-blue-500 via-purple-500 to-pink-500"
                    >
                        {/* Mask Layer */}
                        <div className="w-full h-full bg-[#fafafa] rounded-full"></div>
                    </motion.div>

                    {/* PROFILE IMAGE */}
                    <img
                        src="arya.jpg"
                        alt="profile"
                        className="absolute z-10 w-64 h-64 md:w-72 md:h-72 object-cover rounded-full shadow-2xl"
                    />
                </motion.div>
                {/* SCROLL DOWN TEXT + ICON (Option 2) */}
                <motion.div

                    animate={{ y: [0, 10, 0] }}
                    transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
                    className="flex flex-col   items-center justify-center mt-4"
                >
                    <span className="text-blue-600 text-lg fw-bold mb-2">Scroll Down</span>
                    <BsChevronDown className="text-3xl text-blue-600 mb-2" />
                </motion.div>

            </div>
        </section>
    );
}
