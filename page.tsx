"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import {
  FaGithub,
  FaLinkedin,
  FaEnvelope,
  FaSun,
  FaMoon,
  FaDownload,
  FaDocker,
  FaAws,
  FaLinux,
} from "react-icons/fa";
import { SiKubernetes, SiTerraform, SiJenkins } from "react-icons/si";
import { Typewriter } from "react-simple-typewriter";
import { motion } from "framer-motion";

export default function Home() {
  const [dark, setDark] = useState(true);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const total =
        document.documentElement.scrollHeight -
        document.documentElement.clientHeight;
      setScrollProgress((window.scrollY / total) * 100);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const sectionBase =
    "relative min-h-screen flex items-center justify-center px-6 md:px-16 py-24 overflow-hidden scroll-mt-28";

  const overlay =
    "absolute inset-0 bg-black/70 backdrop-blur-sm -z-10";

  const background =
    "absolute inset-0 -z-20 bg-cover bg-center bg-fixed";

  return (
    <div
      className={`${
        dark ? "bg-black text-white" : "bg-gray-100 text-gray-900"
      } transition-all duration-500`}
    >
      {/* Scroll Progress */}
      <div
        className="fixed top-0 left-0 h-1 bg-gradient-to-r from-blue-500 via-purple-500 to-blue-500 z-50"
        style={{ width: `${scrollProgress}%` }}
      />

      {/* NAVBAR */}
      <nav className="fixed top-0 w-full z-50 backdrop-blur-xl bg-black/80 py-4">
        <div className="max-w-7xl mx-auto px-6 md:px-16 flex justify-between items-center">
          <h1 className="text-xl md:text-2xl font-bold text-blue-400">
            Rameshwar Choure
          </h1>

          <div className="hidden md:flex gap-6">
            {[
              { name: "Home", id: "home" },
              { name: "Skills", id: "skills" },
              { name: "Experience", id: "experience" },
              { name: "Blog", id: "blog" },
              { name: "Contact", id: "contact" },
            ].map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className="px-5 py-2 rounded-full bg-white/5 border border-white/10 hover:bg-blue-500/20 hover:text-blue-400 transition"
              >
                {item.name}
              </a>
            ))}
          </div>

          <button onClick={() => setDark(!dark)} className="text-xl">
            {dark ? <FaSun /> : <FaMoon />}
          </button>
        </div>
      </nav>

      {/* HERO */}
      <section id="home" className={`${sectionBase} flex flex-col md:flex-row gap-12`}>
        <div
          className={background}
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1451187580459-43490279c0fa')",
          }}
        />
        <div className={overlay} />

        <div className="relative z-10 flex-1 space-y-6">
          <h2 className="text-4xl md:text-5xl font-bold">
            Hi, I'm Rameshwar 👋
          </h2>

          <h3 className="text-2xl text-blue-400">
            <Typewriter
              words={[
                "AWS Certified DevOps Engineer",
                "Kubernetes & Cloud Specialist",
                "CI/CD Automation Expert",
              ]}
              loop
              cursor
            />
          </h3>

          <p className="max-w-xl">
            DevOps Engineer with 3+ years experience designing scalable,
            secure AWS cloud infrastructure using Terraform, Docker, Kubernetes.
          </p>

          <a
            href="/resume.pdf"
            download
            className="px-6 py-3 bg-blue-500 rounded-full inline-flex items-center gap-2 hover:bg-blue-600 transition"
          >
            <FaDownload /> Resume
          </a>
        </div>

        <div className="relative z-10 flex-1 flex justify-center">
          <motion.div
            animate={{ y: [0, -20, 0] }}
            transition={{ repeat: Infinity, duration: 5 }}
          >
            <Image
              src="/profile.jpeg"
              alt="Rameshwar Choure"
              width={320}
              height={320}
              className="rounded-full border-4 border-blue-500 shadow-2xl"
            />
          </motion.div>
        </div>
      </section>

     {/* SKILLS */}
<section id="skills" className={sectionBase}>
  <div
    className={background}
    style={{
      backgroundImage:
        "linear-gradient(rgba(0,0,0,0.5), rgba(0,0,0,0.5)), url('https://images.unsplash.com/photo-1558494949-ef010cbdcc31')",
    }}
  />
  <div className={overlay} />

  <div className="relative z-10 max-w-6xl w-full">
    <h2 className="text-4xl font-bold mb-16 text-center">
      Technical Skills
    </h2>

    <div className="grid grid-cols-2 md:grid-cols-4 gap-10 justify-items-center">

      {[
        { name: "Linux", level: 85 },
        { name: "AWS", level: 90 },
         { name: "Docker", level: 90 },
        { name: "Kubernetes", level: 85 },
        { name: "Terraform", level: 85 },
        { name: "Ansible", level: 90 },
        { name: "Jenkins", level: 80 },
        { name: "Prometheus and Grafana", level: 90 },
        
      ].map((skill, index) => {
        const radius = 60;
        const stroke = 10;
        const normalizedRadius = radius - stroke * 0.5;
        const circumference = normalizedRadius * 2 * Math.PI;
        const strokeDashoffset =
          circumference - (skill.level / 100) * circumference;

        return (
          <motion.div
            key={index}
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
            className="flex flex-col items-center"
          >
            <svg height={radius * 2} width={radius * 2}>
              {/* Background Circle */}
              <circle
                stroke="#1f2937"
                fill="transparent"
                strokeWidth={stroke}
                r={normalizedRadius}
                cx={radius}
                cy={radius}
              />

              {/* Animated Progress Circle */}
              <motion.circle
                stroke="#3b82f6"
                fill="transparent"
                strokeWidth={stroke}
                strokeLinecap="round"
                r={normalizedRadius}
                cx={radius}
                cy={radius}
                strokeDasharray={`${circumference} ${circumference}`}
                initial={{ strokeDashoffset: circumference }}
                whileInView={{ strokeDashoffset }}
                transition={{ duration: 1.5 }}
                style={{
                  transform: "rotate(-90deg)",
                  transformOrigin: "50% 50%",
                }}
              />
            </svg>

            <div className="absolute text-lg font-semibold">
              {skill.level}%
            </div>

            <p className="mt-4 text-center">{skill.name}</p>
          </motion.div>
        );
      })}
    </div>
  </div>
</section>

      {/* EXPERIENCE */}
      <section id="experience" className={sectionBase}>
        <div
          className={background}
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1581090700227-4c4f50c50a32')",
          }}
        />
        <div className={overlay} />

        <div className="relative z-10 max-w-4xl">
          <h2 className="text-4xl font-bold mb-12 text-center">
            Professional Experience
          </h2>

          <ul className="space-y-6 list-disc ml-6">
            <li>Architected AWS infrastructure using Terraform.</li>
            <li>Designed CI/CD pipelines reducing deployment time by 60%.</li>
            <li>Deployed microservices on Kubernetes (EKS).</li>
            <li>Implemented monitoring with Prometheus & Grafana.</li>
            <li>Automated provisioning reducing effort by 40%.</li>
          </ul>
        </div>
      </section>

      {/* BLOG */}
      <section id="blog" className={sectionBase}>
        <div
          className={background}
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1518770660439-4636190af475')",
          }}
        />
        <div className={overlay} />

        <div className="relative z-10 max-w-6xl">
          <h2 className="text-4xl font-bold mb-16 text-center">
            DevOps Insights
          </h2>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white/10 backdrop-blur-lg p-6 rounded-xl">
              <h3 className="font-semibold mb-4">Deploy EKS on AWS</h3>
              <p>
                Production-ready EKS deployment with networking, IAM and autoscaling.
              </p>
            </div>

            <div className="bg-white/10 backdrop-blur-lg p-6 rounded-xl">
              <h3 className="font-semibold mb-4">CI/CD with Jenkins</h3>
              <p>
                Automated builds, container security scanning and Kubernetes deployment.
              </p>
            </div>

            <div className="bg-white/10 backdrop-blur-lg p-6 rounded-xl">
              <h3 className="font-semibold mb-4">Terraform IaC Design</h3>
              <p>
                Modular and scalable infrastructure architecture for AWS environments.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className={sectionBase}>
        <div
          className={background}
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1498050108023-c5249f4df085')",
          }}
        />
        <div className={overlay} />

        <div className="relative z-10 text-center">
          <h2 className="text-4xl font-bold mb-6">Let’s Connect</h2>
          <p className="mb-6">chourerameshwar07@gmail.com</p>

          <div className="flex justify-center gap-8 text-3xl">
            <a href="https://github.com/Rameshwar07"><FaGithub /></a>
            <a href="https://linkedin.com/in/rameshwar-choure"><FaLinkedin /></a>
            <a href="mailto:chourerameshwar07@gmail.com"><FaEnvelope /></a>
          </div>
        </div>
      </section>
    </div>
  );
}