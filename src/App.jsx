import React, { useState, useEffect } from 'react';
import { Menu, X, Linkedin, Mail, ExternalLink, ChevronDown, MessageCircle } from 'lucide-react';

export default function Portfolio() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
      
      const sections = ['home', 'about', 'experience', 'skills', 'projects', 'contact'];
      const current = sections.find(section => {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          return rect.top <= 100 && rect.bottom >= 100;
        }
        return false;
      });
      if (current) setActiveSection(current);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsMenuOpen(false);
    }
  };

  const navItems = ['Home', 'About', 'Experience', 'Skills', 'Projects', 'Contact'];

  const skills = [
    { name: 'React.js', level: 88 },
    { name: 'JavaScript (ES6+)', level: 85 },
    { name: 'HTML5 & CSS3', level: 92 },
    { name: 'Node.js & Express.js', level: 72 },
    { name: 'Tailwind CSS', level: 85 },
    { name: 'MongoDB', level: 68 },
    { name: 'PHP', level: 75 },
    { name: 'Git & GitHub', level: 80 }
  ];

  const projects = [
    {
      title: 'Trading Web Application',
      description: 'A responsive trading interface featuring real-time market watch, position tracking, funds overview, and dynamic UI for indices like NIFTY and BANKNIFTY. Built for a seamless investment and trading experience.',
      tech: ['React.js', 'JavaScript', 'Tailwind CSS'],
      demo: 'https://trading-app-nu-ivory.vercel.app/',
    
      image: '/trading-preview.png',
    },
    {
      title: 'Litpax Technology',
      description: "Full website for India's leading lithium ion battery manufacturer — covering EV, solar, medical, and portable battery products. Built with a dynamic product catalog, shopping branch, and a custom admin panel for product & access management.",
      tech: ['HTML5', 'CSS3', 'JavaScript', 'Bootstrap', 'PHP'],
      demo: 'https://litpaxtechnology.com/',
 
      image: '/litpax-preview.png',
    },
    {
      title: 'Full-Stack E-Commerce App',
      description: 'A complete e-commerce platform with JWT-based user authentication, dynamic product fetching via APIs, cart management, smooth React routing, and Razorpay payment gateway integration for seamless checkout.',
      tech: ['React.js', 'Node.js', 'Express', 'MongoDB', 'Razorpay'],
      demo: '#',
      image: '/project3.png',
    },
  ];

  const experiences = [
    {
      title: 'Web Developer',
      company: 'Web Temple, Sirsa, Haryana',
      period: 'August 2023 – Present',
      description: 'Built 50+ responsive websites using HTML5, CSS3, JS(ES6+), and PHP with working knowledge of the MERN Stack. Improved website speed by 80% via code optimization and image compression. Developed dynamic user interfaces using React.js with reusable components and state management.'
    },
    {
      title: 'Front-End Web Developer Intern',
      company: 'Web Temple, Sirsa, Haryana',
      period: 'May 2023 – July 2023',
      description: 'Supported senior developers in building websites using HTML, CSS, JavaScript, and PHP. Identified and resolved UI/UX issues, increasing page speed and user satisfaction by 20%.'
    }
  ];

  return (
    <div className="bg-gray-900 text-gray-100 min-h-screen">
      {/* Navigation */}
      <nav className={`fixed w-full z-50 transition-all duration-300 ${isScrolled ? 'bg-gray-900/95 backdrop-blur-md shadow-lg border-b border-gray-800' : 'bg-gray-900/80 backdrop-blur-sm border-b border-gray-800/50'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="text-2xl font-bold bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
              Portfolio
            </div>

            {/* Desktop Navigation */}
            <div className="hidden md:block">
              <div className="flex space-x-1">
                {navItems.map((item) => (
                  <button
                    key={item}
                    onClick={() => scrollToSection(item.toLowerCase())}
                    className={`px-4 py-2 rounded-lg font-medium transition-all duration-300 relative ${
                      activeSection === item.toLowerCase() 
                        ? 'text-cyan-400 bg-cyan-500/10' 
                        : 'text-gray-300 hover:text-cyan-400 hover:bg-gray-800'
                    }`}
                  >
                    {item}
                    {activeSection === item.toLowerCase() && (
                      <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-cyan-400 to-blue-500"></span>
                    )}
                  </button>
                ))}
              </div>
            </div>

            {/* Mobile menu button */}
            <div className="md:hidden">
              <button
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="text-gray-300 hover:text-cyan-400 transition-colors"
              >
                {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden bg-gray-800/95 backdrop-blur-md border-t border-gray-700">
            <div className="px-2 pt-2 pb-3 space-y-1">
              {navItems.map((item) => (
                <button
                  key={item}
                  onClick={() => scrollToSection(item.toLowerCase())}
                  className={`block w-full text-left px-4 py-3 rounded-lg font-medium transition-all ${
                    activeSection === item.toLowerCase()
                      ? 'text-cyan-400 bg-cyan-500/10 border-l-4 border-cyan-400'
                      : 'text-gray-300 hover:text-cyan-400 hover:bg-gray-700'
                  }`}
                >
                  {item}
                </button>
              ))}
            </div>
          </div>
        )}
      </nav>

      {/* Home Section */}
      <section id="home" className="min-h-[calc(100vh-4rem)] md:min-h-screen flex items-center justify-center px-4 py-8 md:py-0 relative overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-gray-900"></div>
          <div className="absolute top-0 -left-20 w-96 h-96 bg-cyan-500/20 rounded-full blur-3xl animate-blob"></div>
          <div className="absolute top-0 -right-20 w-96 h-96 bg-blue-500/20 rounded-full blur-3xl animate-blob animation-delay-2000"></div>
          <div className="absolute -bottom-20 left-1/3 w-96 h-96 bg-purple-500/20 rounded-full blur-3xl animate-blob animation-delay-4000"></div>
        </div>
        
        <div className="max-w-4xl mx-auto text-center relative z-10">
          <h1 className="text-4xl sm:text-5xl md:text-7xl font-bold mb-3 md:mb-6 bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-600 bg-clip-text text-transparent leading-tight">
            Hi, I'm Khushi Verma
          </h1>
          <p className="text-lg sm:text-xl md:text-2xl text-gray-300 mb-2 md:mb-8 font-light">
            Web Developer & React.js Enthusiast
          </p>
          <p className="text-sm md:text-lg text-gray-400 mb-5 md:mb-12 max-w-2xl mx-auto leading-relaxed">
            Building fast, responsive, and modern web experiences with 2.5+ years of hands-on experience across e-commerce and service-based industries.
          </p>
          <div className="flex gap-3 md:gap-4 justify-center">
            <button
              onClick={() => scrollToSection('projects')}
              className="px-5 py-2.5 md:px-8 md:py-3 text-sm md:text-base bg-gradient-to-r from-cyan-500 to-blue-600 rounded-lg font-semibold hover:shadow-lg hover:shadow-cyan-500/50 transition-all duration-300 hover:scale-105"
            >
              View My Work
            </button>
            <button
              onClick={() => scrollToSection('contact')}
              className="px-5 py-2.5 md:px-8 md:py-3 text-sm md:text-base border-2 border-cyan-500 rounded-lg font-semibold hover:bg-cyan-500/10 transition-all duration-300 hover:scale-105"
            >
              Get In Touch
            </button>
          </div>
        </div>
        <button
          onClick={() => scrollToSection('about')}
          className="absolute bottom-4 md:bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce text-cyan-400 hover:text-cyan-300 transition-colors"
        >
          <ChevronDown size={32} />
        </button>
        
        <style jsx>{`
          @keyframes blob {
            0%, 100% { transform: translate(0, 0) scale(1); }
            25% { transform: translate(20px, -50px) scale(1.1); }
            50% { transform: translate(-20px, 20px) scale(0.9); }
            75% { transform: translate(50px, 50px) scale(1.05); }
          }
          .animate-blob { animation: blob 15s infinite ease-in-out; }
          .animation-delay-2000 { animation-delay: 2s; }
          .animation-delay-4000 { animation-delay: 4s; }
        `}</style>
      </section>

      {/* About Section */}
      <section id="about" className="py-10 md:py-20 px-4 bg-gray-800/50">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-8 md:mb-16">
            <span className="text-cyan-400 font-semibold text-sm uppercase tracking-wider">Get to know me</span>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mt-2 mb-3 md:mb-4">
              <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">About Me</span>
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-cyan-400 to-blue-500 mx-auto rounded-full"></div>
          </div>
          
          <div className="grid md:grid-cols-2 gap-6 md:gap-12 items-center">
            <div className="space-y-4 md:space-y-6 order-2 md:order-1">
              <p className="text-gray-300 text-lg leading-relaxed">
                I'm a passionate web developer with 2.5 years of experience crafting responsive, high-performance websites and applications. I specialize in HTML5, CSS3, JavaScript (ES6+), React.js, and PHP, with hands-on experience across the MERN Stack.
              </p>
              <p className="text-gray-300 text-lg leading-relaxed">
                I've delivered solutions for e-commerce and service-based industries — building 50+ websites, optimizing page speeds, and creating dynamic UIs with reusable React components. I take pride in maintaining a 98% on-time project delivery rate while handling multiple concurrent projects.
              </p>
              
              <div className="hidden md:flex gap-4 pt-4">
                <a href="https://wa.me/919350530281" target="_blank" rel="noopener noreferrer" className="text-gray-300 hover:text-cyan-400 transition-colors p-3 bg-gray-800 rounded-lg hover:bg-gray-700">
                  <MessageCircle size={24} />
                </a>
                <a href="https://www.linkedin.com/in/khushi-verma-b28159309/" target="_blank" rel="noopener noreferrer" className="text-gray-300 hover:text-cyan-400 transition-colors p-3 bg-gray-800 rounded-lg hover:bg-gray-700">
                  <Linkedin size={24} />
                </a>
                <a href="mailto:khushiverma3052002@gmail.com" className="text-gray-300 hover:text-cyan-400 transition-colors p-3 bg-gray-800 rounded-lg hover:bg-gray-700">
                  <Mail size={24} />
                </a>
              </div>
            </div>
            
            <div className="relative group order-1 md:order-2">
              <div className="absolute -inset-1 bg-gradient-to-r from-cyan-500 to-blue-500 rounded-2xl blur opacity-25 group-hover:opacity-40 transition duration-300"></div>
              <div className="relative w-full h-64 md:h-96 bg-gradient-to-br from-gray-800 to-gray-900 rounded-2xl border border-gray-700 overflow-hidden">
                {/* ✅ HOW TO ADD YOUR PHOTO:
                    1. Save your photo as "profile.jpg" (or .png / .webp)
                    2. Put it inside your /public folder
                    3. Your photo will automatically appear here */}
                <img
                  src="/profile.jpg"
                  alt="Khushi Verma"
                  className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                  onError={(e) => {
                    e.target.style.display = 'none';
                    e.target.nextSibling.style.display = 'flex';
                  }}
                />
                <div
                  className="absolute inset-0 items-center justify-center bg-gradient-to-br from-gray-800 to-gray-900"
                  style={{ display: 'none' }}
                >
                  <div className="text-center">
                    <div className="w-32 h-32 md:w-48 md:h-48 mx-auto rounded-full bg-gradient-to-br from-cyan-500/30 to-blue-500/30 flex items-center justify-center mb-4 border-4 border-gray-700">
                      <span className="text-4xl md:text-6xl">👩‍💻</span>
                    </div>
                    <p className="text-sm text-gray-400">Add profile.jpg to /public</p>
                  </div>
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-gray-900/40 via-transparent to-transparent pointer-events-none"></div>
              </div>
            </div>
            
            <div className="flex md:hidden gap-4 justify-center order-3">
              <a href="https://wa.me/919350530281" target="_blank" rel="noopener noreferrer" className="text-gray-300 hover:text-cyan-400 transition-colors p-3 bg-gray-800 rounded-lg hover:bg-gray-700">
                <MessageCircle size={24} />
              </a>
              <a href="https://www.linkedin.com/in/khushi-verma-b28159309/" target="_blank" rel="noopener noreferrer" className="text-gray-300 hover:text-cyan-400 transition-colors p-3 bg-gray-800 rounded-lg hover:bg-gray-700">
                <Linkedin size={24} />
              </a>
              <a href="mailto:khushiverma3052002@gmail.com" className="text-gray-300 hover:text-cyan-400 transition-colors p-3 bg-gray-800 rounded-lg hover:bg-gray-700">
                <Mail size={24} />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-10 md:py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-8 md:mb-16">
            <span className="text-cyan-400 font-semibold text-sm uppercase tracking-wider">My Work</span>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mt-2 mb-3 md:mb-4">
              <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">Projects</span>
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-cyan-400 to-blue-500 mx-auto rounded-full"></div>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            {projects.map((project, index) => (
              <div key={index} className="bg-gray-800 rounded-xl overflow-hidden border border-gray-700 hover:border-cyan-500/50 transition-all duration-300 group">
                <div className="h-48 bg-gradient-to-br from-cyan-500/20 to-blue-500/20 flex items-center justify-center overflow-hidden relative">
                  {project.image ? (
                    <>
                      <img
                        src={project.image}
                        alt={project.title}
                        className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-300"
                        onError={(e) => {
                          e.target.style.display = 'none';
                          e.target.parentNode.querySelector('.fallback-icon').style.display = 'flex';
                        }}
                      />
                      <div className="fallback-icon w-full h-full items-center justify-center absolute inset-0" style={{ display: 'none' }}>
                        <span className="text-6xl opacity-50">📈</span>
                      </div>
                    </>
                  ) : (
                    <span className="text-6xl opacity-50">🚀</span>
                  )}
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-semibold mb-2 text-cyan-400">{project.title}</h3>
                  <p className="text-gray-400 mb-4 text-sm">{project.description}</p>
                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.tech.map((tech, i) => (
                      <span key={i} className="px-3 py-1 bg-gray-700 rounded-full text-xs text-gray-300">
                        {tech}
                      </span>
                    ))}
                  </div>
                  <div className="flex gap-4">
                    {project.demo !== '#' ? (
                      <a href={project.demo} target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-cyan-400 transition-colors flex items-center gap-1 text-sm">
                        <ExternalLink size={18} />
                        <span>Live Demo</span>
                      </a>
                    ) : (
                      <span className="text-gray-600 flex items-center gap-1 text-sm cursor-not-allowed">
                        <ExternalLink size={18} />
                        <span>Coming Soon</span>
                      </span>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section id="experience" className="py-10 md:py-20 px-4 bg-gray-800/50">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-8 md:mb-16">
            <span className="text-cyan-400 font-semibold text-sm uppercase tracking-wider">My Journey</span>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mt-2 mb-3 md:mb-4">
              <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">Experience</span>
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-cyan-400 to-blue-500 mx-auto rounded-full"></div>
          </div>
          <div className="space-y-6 md:space-y-8">
            {experiences.map((exp, index) => (
              <div key={index} className="bg-gray-800 rounded-xl p-6 border border-gray-700 hover:border-cyan-500/50 transition-all duration-300">
                <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4">
                  <div>
                    <h3 className="text-2xl font-semibold text-cyan-400">{exp.title}</h3>
                    <p className="text-gray-400 text-lg">{exp.company}</p>
                  </div>
                  <span className="text-gray-500 mt-2 md:mt-0">{exp.period}</span>
                </div>
                <p className="text-gray-300">{exp.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="py-10 md:py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-8 md:mb-16">
            <span className="text-cyan-400 font-semibold text-sm uppercase tracking-wider">What I Do</span>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mt-2 mb-3 md:mb-4">
              <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">Skills</span>
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-cyan-400 to-blue-500 mx-auto rounded-full"></div>
          </div>
          <div className="grid md:grid-cols-2 gap-6 md:gap-8">
            {skills.map((skill, index) => (
              <div key={index} className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-300 font-medium">{skill.name}</span>
                  <span className="text-cyan-400">{skill.level}%</span>
                </div>
                <div className="h-3 bg-gray-700 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-cyan-500 to-blue-600 rounded-full transition-all duration-1000 ease-out"
                    style={{ width: `${skill.level}%` }}
                  ></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-10 md:py-20 px-4 bg-gray-800/50">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-8 md:mb-16">
            <span className="text-cyan-400 font-semibold text-sm uppercase tracking-wider">Let's Connect</span>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mt-2 mb-3 md:mb-4">
              <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">Get In Touch</span>
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-cyan-400 to-blue-500 mx-auto rounded-full"></div>
          </div>
          
          <div className="text-center mb-6 md:mb-8">
            <p className="text-gray-300 text-base md:text-lg mb-2">
              I'm always open to new opportunities and collaborations.
            </p>
            <p className="text-gray-400 text-sm md:text-base">
              Feel free to reach out through any of these platforms!
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6 mb-8">
            {/* WhatsApp */}
            <a 
              href="https://wa.me/919350530281" 
              target="_blank" 
              rel="noopener noreferrer"
              className="group relative bg-gradient-to-br from-gray-800 to-gray-900 p-6 rounded-xl border border-gray-700 hover:border-green-500/50 transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-green-500/20"
            >
              <div className="flex flex-col items-center text-center space-y-3">
                <div className="w-16 h-16 bg-green-500/10 rounded-full flex items-center justify-center group-hover:bg-green-500/20 transition-all">
                  <MessageCircle className="w-8 h-8 text-green-500" />
                </div>
                <h3 className="text-lg font-semibold text-gray-200 group-hover:text-green-400 transition-colors">WhatsApp</h3>
                <p className="text-sm text-gray-400">Chat with me</p>
              </div>
              <div className="absolute inset-0 bg-gradient-to-r from-green-500/0 via-green-500/5 to-green-500/0 opacity-0 group-hover:opacity-100 transition-opacity rounded-xl"></div>
            </a>

            {/* Phone */}
            <a 
              href="tel:+919350530281"
              className="group relative bg-gradient-to-br from-gray-800 to-gray-900 p-6 rounded-xl border border-gray-700 hover:border-blue-500/50 transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-blue-500/20"
            >
              <div className="flex flex-col items-center text-center space-y-3">
                <div className="w-16 h-16 bg-blue-500/10 rounded-full flex items-center justify-center group-hover:bg-blue-500/20 transition-all">
                  <svg className="w-8 h-8 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                </div>
                <h3 className="text-lg font-semibold text-gray-200 group-hover:text-blue-400 transition-colors">Phone</h3>
                <p className="text-sm text-gray-400">+91 93505 30281</p>
              </div>
              <div className="absolute inset-0 bg-gradient-to-r from-blue-500/0 via-blue-500/5 to-blue-500/0 opacity-0 group-hover:opacity-100 transition-opacity rounded-xl"></div>
            </a>

            {/* Email */}
            <a 
              href="mailto:khushiverma3052002@gmail.com"
              className="group relative bg-gradient-to-br from-gray-800 to-gray-900 p-6 rounded-xl border border-gray-700 hover:border-red-500/50 transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-red-500/20"
            >
              <div className="flex flex-col items-center text-center space-y-3">
                <div className="w-16 h-16 bg-red-500/10 rounded-full flex items-center justify-center group-hover:bg-red-500/20 transition-all">
                  <Mail className="w-8 h-8 text-red-500" />
                </div>
                <h3 className="text-lg font-semibold text-gray-200 group-hover:text-red-400 transition-colors">Email</h3>
                <p className="text-sm text-gray-400">Send me an email</p>
              </div>
              <div className="absolute inset-0 bg-gradient-to-r from-red-500/0 via-red-500/5 to-red-500/0 opacity-0 group-hover:opacity-100 transition-opacity rounded-xl"></div>
            </a>

            {/* LinkedIn */}
            <a 
              href="https://www.linkedin.com/in/khushi-verma-b28159309/" 
              target="_blank" 
              rel="noopener noreferrer"
              className="group relative bg-gradient-to-br from-gray-800 to-gray-900 p-6 rounded-xl border border-gray-700 hover:border-blue-400/50 transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-blue-400/20"
            >
              <div className="flex flex-col items-center text-center space-y-3">
                <div className="w-16 h-16 bg-blue-400/10 rounded-full flex items-center justify-center group-hover:bg-blue-400/20 transition-all">
                  <Linkedin className="w-8 h-8 text-blue-400" />
                </div>
                <h3 className="text-lg font-semibold text-gray-200 group-hover:text-blue-400 transition-colors">LinkedIn</h3>
                <p className="text-sm text-gray-400">Let's connect</p>
              </div>
              <div className="absolute inset-0 bg-gradient-to-r from-blue-400/0 via-blue-400/5 to-blue-400/0 opacity-0 group-hover:opacity-100 transition-opacity rounded-xl"></div>
            </a>

            {/* GitHub */}
            <a 
              href="https://github.com/Khushi113v/" 
              target="_blank" 
              rel="noopener noreferrer"
              className="group relative bg-gradient-to-br from-gray-800 to-gray-900 p-6 rounded-xl border border-gray-700 hover:border-purple-500/50 transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-purple-500/20"
            >
              <div className="flex flex-col items-center text-center space-y-3">
                <div className="w-16 h-16 bg-purple-500/10 rounded-full flex items-center justify-center group-hover:bg-purple-500/20 transition-all">
                  <svg className="w-8 h-8 text-purple-500" fill="currentColor" viewBox="0 0 24 24">
                    <path fillRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" clipRule="evenodd" />
                  </svg>
                </div>
                <h3 className="text-lg font-semibold text-gray-200 group-hover:text-purple-400 transition-colors">GitHub</h3>
                <p className="text-sm text-gray-400">Check my repos</p>
              </div>
              <div className="absolute inset-0 bg-gradient-to-r from-purple-500/0 via-purple-500/5 to-purple-500/0 opacity-0 group-hover:opacity-100 transition-opacity rounded-xl"></div>
            </a>
          </div>

          {/* <div className="text-center">
            <p className="text-gray-400 text-sm">
              Available for freelance opportunities and collaborations
            </p>
          </div> */}
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-4 border-t border-gray-800">
        <div className="max-w-6xl mx-auto text-center text-gray-400">
          <p>&copy; 2025 Khushi Verma. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}