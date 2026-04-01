'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { Mail, BookOpen, FileText, ExternalLink, Menu, X } from 'lucide-react';

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    element?.scrollIntoView({ behavior: 'smooth' });
    setMenuOpen(false);
  };

  return (
    <div className="min-h-screen bg-white dark:bg-black text-black dark:text-white">
      {/* Header/Navigation */}
      <header className="sticky top-0 z-50 bg-white/80 dark:bg-black/80 backdrop-blur-md border-b border-gray-200 dark:border-gray-800">
        <nav className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
          <div className="text-2xl font-bold">Aditya Raj</div>
          
          {/* Mobile menu button */}
          <button 
            className="md:hidden"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>

          {/* Desktop navigation */}
          <ul className="hidden md:flex gap-8 text-lg">
            <li><button onClick={() => scrollToSection('hero')} className="hover:text-blue-600 dark:hover:text-blue-400 transition">Home</button></li>
            <li><button onClick={() => scrollToSection('about')} className="hover:text-blue-600 dark:hover:text-blue-400 transition">About</button></li>
            <li><button onClick={() => scrollToSection('skills')} className="hover:text-blue-600 dark:hover:text-blue-400 transition">Skills</button></li>
            <li><button onClick={() => scrollToSection('projects')} className="hover:text-blue-600 dark:hover:text-blue-400 transition">Projects</button></li>
            <li><button onClick={() => scrollToSection('contact')} className="hover:text-blue-600 dark:hover:text-blue-400 transition">Contact</button></li>
          </ul>
        </nav>

        {/* Mobile menu */}
        {menuOpen && (
          <div className="md:hidden bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-800">
            <ul className="flex flex-col gap-4 px-4 py-4 text-lg">
              <li><button onClick={() => scrollToSection('hero')} className="hover:text-blue-600 dark:hover:text-blue-400 transition">Home</button></li>
              <li><button onClick={() => scrollToSection('about')} className="hover:text-blue-600 dark:hover:text-blue-400 transition">About</button></li>
              <li><button onClick={() => scrollToSection('skills')} className="hover:text-blue-600 dark:hover:text-blue-400 transition">Skills</button></li>
              <li><button onClick={() => scrollToSection('projects')} className="hover:text-blue-600 dark:hover:text-blue-400 transition">Projects</button></li>
              <li><button onClick={() => scrollToSection('contact')} className="hover:text-blue-600 dark:hover:text-blue-400 transition">Contact</button></li>
            </ul>
          </div>
        )}
      </header>

      {/* Hero Section */}
      <section 
        id="hero" 
        className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-32 text-center relative overflow-hidden rounded-lg"
        style={{
          backgroundImage: 'url(/hero-bg.jpg)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundAttachment: 'fixed'
        }}
      >
        {/* Overlay */}
        <div className="absolute inset-0 bg-black/50 rounded-lg"></div>
        
        {/* Content */}
        <div className="relative z-10">
          <div className="flex justify-center mb-8">
            <div className="relative w-32 h-32 md:w-40 md:h-40 rounded-full overflow-hidden border-4 border-blue-400 shadow-lg">
              <Image
                src="/profile.png"
                alt="Aditya Raj"
                fill
                sizes="(max-width: 768px) 128px, 160px"
                className="object-cover"
                priority
              />
            </div>
          </div>
          <h1 className="text-4xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-blue-300 to-purple-300 bg-clip-text text-transparent">
            Aditya Raj
          </h1>
          <p className="text-xl md:text-2xl text-blue-100 mb-8">
            Web Developer | PC Application Developer | Mobile Application Developer
          </p>
          <p className="text-lg text-blue-50 max-w-2xl mx-auto mb-8">
            Building modern, responsive web applications and cross-platform desktop & mobile solutions with cutting-edge technologies.
          </p>
          <button 
            onClick={() => scrollToSection('projects')}
            className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-lg text-lg font-semibold transition shadow-lg"
          >
            View My Work
          </button>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="bg-gray-50 dark:bg-gray-900 py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">About Me</h2>
          <div className="max-w-3xl mx-auto text-lg text-gray-700 dark:text-gray-300 space-y-6">
            <p>
              I'm a passionate developer with expertise in creating modern web applications, desktop software, and mobile applications. With a strong foundation in multiple programming languages and frameworks, I focus on building scalable, user-friendly solutions.
            </p>
            <p>
              My journey in development started with web technologies and has expanded to include desktop and mobile application development. I believe in writing clean, maintainable code and staying updated with the latest industry trends.
            </p>
            <p>
              Whether it's building responsive websites, desktop applications, or mobile apps, I bring creativity, attention to detail, and a passion for solving complex problems.
            </p>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section 
        id="skills" 
        className="py-20 relative overflow-hidden"
        style={{
          backgroundImage: 'url(/skills-bg.jpg)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundAttachment: 'fixed'
        }}
      >
        {/* Overlay */}
        <div className="absolute inset-0 bg-black/60"></div>
        
        {/* Content */}
        <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center text-white">Skills</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white/10 backdrop-blur-md p-6 rounded-lg border border-white/20 hover:bg-white/20 transition">
              <h3 className="text-xl font-bold mb-4 text-white">Web Development</h3>
              <ul className="space-y-2 text-gray-100">
                <li>• HTML, CSS, JavaScript/TypeScript</li>
                <li>• React.js / Next.js</li>
                <li>• Tailwind CSS</li>
                <li>• RESTful APIs</li>
                <li>• Responsive Design</li>
              </ul>
            </div>

            <div className="bg-white/10 backdrop-blur-md p-6 rounded-lg border border-white/20 hover:bg-white/20 transition">
              <h3 className="text-xl font-bold mb-4 text-white">Desktop Applications</h3>
              <ul className="space-y-2 text-gray-100">
                <li>• C# / .NET</li>
                <li>• Windows Forms</li>
                <li>• WPF</li>
                <li>• Python</li>
                <li>• Cross-platform Development</li>
              </ul>
            </div>

            <div className="bg-white/10 backdrop-blur-md p-6 rounded-lg border border-white/20 hover:bg-white/20 transition">
              <h3 className="text-xl font-bold mb-4 text-white">Mobile Development</h3>
              <ul className="space-y-2 text-gray-100">
                <li>• React Native</li>
                <li>• Flutter</li>
                <li>• Android Development</li>
                <li>• iOS Development</li>
                <li>• Cross-platform Solutions</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="bg-gray-50 dark:bg-gray-900 py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">Featured Projects</h2>
          <div className="grid md:grid-cols-2 gap-8">
            {/* Project 1 */}
            <div className="bg-white dark:bg-black rounded-lg overflow-hidden border border-gray-200 dark:border-gray-800 hover:shadow-lg transition">
              <div className="bg-gradient-to-r from-blue-500 to-blue-600 h-40 flex items-center justify-center">
                <span className="text-white text-4xl font-bold">WEB</span>
              </div>
              <div className="p-6">
                <h3 className="text-2xl font-bold mb-2">Modern Web Application</h3>
                <p className="text-gray-600 dark:text-gray-400 mb-4">
                  A responsive web application built with React and Next.js, featuring real-time data updates and modern UI/UX design.
                </p>
                <div className="flex gap-2 mb-4 flex-wrap">
                  <span className="bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 px-3 py-1 rounded-full text-sm">React</span>
                  <span className="bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 px-3 py-1 rounded-full text-sm">Next.js</span>
                  <span className="bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 px-3 py-1 rounded-full text-sm">Tailwind</span>
                </div>
                <a href="#" className="text-blue-600 dark:text-blue-400 font-semibold flex items-center gap-2 hover:gap-3 transition">
                  View Project <ExternalLink size={16} />
                </a>
              </div>
            </div>

            {/* Project 2 */}
            <div className="bg-white dark:bg-black rounded-lg overflow-hidden border border-gray-200 dark:border-gray-800 hover:shadow-lg transition">
              <div className="bg-gradient-to-r from-purple-500 to-purple-600 h-40 flex items-center justify-center">
                <span className="text-white text-4xl font-bold">APP</span>
              </div>
              <div className="p-6">
                <h3 className="text-2xl font-bold mb-2">Desktop Application</h3>
                <p className="text-gray-600 dark:text-gray-400 mb-4">
                  A feature-rich desktop application built with C# and WPF, providing efficient workflow management and data processing.
                </p>
                <div className="flex gap-2 mb-4 flex-wrap">
                  <span className="bg-purple-100 dark:bg-purple-900 text-purple-800 dark:text-purple-200 px-3 py-1 rounded-full text-sm">C#</span>
                  <span className="bg-purple-100 dark:bg-purple-900 text-purple-800 dark:text-purple-200 px-3 py-1 rounded-full text-sm">WPF</span>
                  <span className="bg-purple-100 dark:bg-purple-900 text-purple-800 dark:text-purple-200 px-3 py-1 rounded-full text-sm">.NET</span>
                </div>
                <a href="#" className="text-purple-600 dark:text-purple-400 font-semibold flex items-center gap-2 hover:gap-3 transition">
                  View Project <ExternalLink size={16} />
                </a>
              </div>
            </div>

            {/* Project 3 */}
            <div className="bg-white dark:bg-black rounded-lg overflow-hidden border border-gray-200 dark:border-gray-800 hover:shadow-lg transition">
              <div className="bg-gradient-to-r from-green-500 to-green-600 h-40 flex items-center justify-center">
                <span className="text-white text-4xl font-bold">MOBILE</span>
              </div>
              <div className="p-6">
                <h3 className="text-2xl font-bold mb-2">Mobile Application</h3>
                <p className="text-gray-600 dark:text-gray-400 mb-4">
                  Cross-platform mobile application built with React Native, delivering seamless experience on both iOS and Android.
                </p>
                <div className="flex gap-2 mb-4 flex-wrap">
                  <span className="bg-green-100 dark:bg-green-900 text-green-800 dark:text-green-200 px-3 py-1 rounded-full text-sm">React Native</span>
                  <span className="bg-green-100 dark:bg-green-900 text-green-800 dark:text-green-200 px-3 py-1 rounded-full text-sm">iOS</span>
                  <span className="bg-green-100 dark:bg-green-900 text-green-800 dark:text-green-200 px-3 py-1 rounded-full text-sm">Android</span>
                </div>
                <a href="#" className="text-green-600 dark:text-green-400 font-semibold flex items-center gap-2 hover:gap-3 transition">
                  View Project <ExternalLink size={16} />
                </a>
              </div>
            </div>

            {/* Project 4 */}
            <div className="bg-white dark:bg-black rounded-lg overflow-hidden border border-gray-200 dark:border-gray-800 hover:shadow-lg transition">
              <div className="bg-gradient-to-r from-orange-500 to-orange-600 h-40 flex items-center justify-center">
                <span className="text-white text-4xl font-bold">REST</span>
              </div>
              <div className="p-6">
                <h3 className="text-2xl font-bold mb-2">REST API & Backend</h3>
                <p className="text-gray-600 dark:text-gray-400 mb-4">
                  Robust backend API built with Node.js and Express, providing secure and scalable endpoints for modern applications.
                </p>
                <div className="flex gap-2 mb-4 flex-wrap">
                  <span className="bg-orange-100 dark:bg-orange-900 text-orange-800 dark:text-orange-200 px-3 py-1 rounded-full text-sm">Node.js</span>
                  <span className="bg-orange-100 dark:bg-orange-900 text-orange-800 dark:text-orange-200 px-3 py-1 rounded-full text-sm">Express</span>
                  <span className="bg-orange-100 dark:bg-orange-900 text-orange-800 dark:text-orange-200 px-3 py-1 rounded-full text-sm">MongoDB</span>
                </div>
                <a href="#" className="text-orange-600 dark:text-orange-400 font-semibold flex items-center gap-2 hover:gap-3 transition">
                  View Project <ExternalLink size={16} />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section 
        id="contact" 
        className="py-20 relative overflow-hidden"
        style={{
          backgroundImage: 'url(/contact-bg.jpg)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundAttachment: 'fixed'
        }}
      >
        {/* Overlay */}
        <div className="absolute inset-0 bg-black/60"></div>
        
        {/* Content */}
        <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center text-white">Get In Touch</h2>
          <div className="max-w-2xl mx-auto text-center">
            <p className="text-lg text-gray-100 mb-8">
              I'm always interested in hearing about new projects and opportunities. Feel free to reach out!
            </p>
            <div className="flex justify-center gap-6 mb-8 flex-wrap">
              <a href="mailto:aditya@example.com" className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg flex items-center gap-2 transition shadow-lg">
                <Mail size={20} /> Email Me
              </a>
              <a href="#" className="bg-blue-800 hover:bg-blue-900 text-white px-6 py-3 rounded-lg flex items-center gap-2 transition shadow-lg">
                <BookOpen size={20} /> GitHub
              </a>
              <a href="#" className="bg-blue-700 hover:bg-blue-800 text-white px-6 py-3 rounded-lg flex items-center gap-2 transition shadow-lg">
                <FileText size={20} /> LinkedIn
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-100 dark:bg-gray-900 border-t border-gray-200 dark:border-gray-800 py-8">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-gray-600 dark:text-gray-400">
          <p>&copy; 2026 Aditya Raj. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
