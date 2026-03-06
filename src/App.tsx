import React, { useState, useEffect, useRef } from 'react';
import { Terminal, Code2, Database, Cloud, Mail, Github, Linkedin, ExternalLink, ChevronRight, Send } from 'lucide-react';
import { motion } from 'motion/react';

const TypewriterText = ({ text, delay = 0, onComplete }: { text: string, delay?: number, onComplete?: () => void }) => {
  const [displayedText, setDisplayedText] = useState('');
  
  useEffect(() => {
    let i = 0;
    const timer = setTimeout(() => {
      const interval = setInterval(() => {
        setDisplayedText(text.substring(0, i + 1));
        i++;
        if (i >= text.length) {
          clearInterval(interval);
          if (onComplete) onComplete();
        }
      }, 30);
      return () => clearInterval(interval);
    }, delay);
    return () => clearTimeout(timer);
  }, [text, delay, onComplete]);

  return <span>{displayedText}</span>;
};

export default function App() {
  const [bootSequence, setBootSequence] = useState(0);
  const [contactForm, setContactForm] = useState({ name: '', email: '', message: '' });
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');

  useEffect(() => {
    const timers = [
      setTimeout(() => setBootSequence(1), 800),
      setTimeout(() => setBootSequence(2), 1600),
      setTimeout(() => setBootSequence(3), 2400),
    ];
    return () => timers.forEach(clearTimeout);
  }, []);

  const handleContactSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitStatus('submitting');
    
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(contactForm),
      });
      
      if (response.ok) {
        setSubmitStatus('success');
        setContactForm({ name: '', email: '', message: '' });
        setTimeout(() => setSubmitStatus('idle'), 5000);
      } else {
        setSubmitStatus('error');
        setTimeout(() => setSubmitStatus('idle'), 5000);
      }
    } catch (error) {
      setSubmitStatus('error');
      setTimeout(() => setSubmitStatus('idle'), 5000);
    }
  };

  if (bootSequence < 3) {
    return (
      <div className="min-h-screen bg-[#0a0a0a] text-[#22c55e] p-8 font-mono flex flex-col justify-center items-center">
        <div className="max-w-2xl w-full">
          <p className="mb-2">{'>'} Initialize OS...</p>
          {bootSequence >= 1 && <p className="mb-2">{'>'} Loading kernel modules [OK]</p>}
          {bootSequence >= 2 && <p className="mb-2">{'>'} Mounting file systems [OK]</p>}
          {bootSequence >= 2 && <p className="mb-2">{'>'} Starting user session for Adil Khan...</p>}
          <div className="mt-4 flex items-center">
            <div className="w-4 h-4 bg-[#22c55e] animate-pulse rounded-sm mr-2"></div>
            <span>Booting...</span>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-[#e5e5e5] font-mono selection:bg-[#22c55e] selection:text-[#0a0a0a]">
      {/* Navigation / Top Bar */}
      <nav className="fixed top-0 w-full border-b border-[#333] bg-[#0a0a0a]/90 backdrop-blur-sm z-50">
        <div className="max-w-5xl mx-auto px-6 py-4 flex justify-between items-center">
          <div className="flex items-center space-x-2 text-[#22c55e]">
            <Terminal size={20} />
            <span className="font-bold">adil_khan.sh</span>
          </div>
          <div className="hidden md:flex space-x-6 text-sm">
            <a href="#about" className="hover:text-[#22c55e] transition-colors">~/about</a>
            <a href="#experience" className="hover:text-[#22c55e] transition-colors">~/experience</a>
            <a href="#skills" className="hover:text-[#22c55e] transition-colors">~/skills</a>
            <a href="#contact" className="hover:text-[#22c55e] transition-colors">~/contact</a>
          </div>
        </div>
      </nav>

      <main className="max-w-5xl mx-auto px-6 pt-32 pb-24 space-y-32">
        
        {/* Hero Section */}
        <section className="space-y-6">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-block px-3 py-1 border border-[#22c55e]/30 bg-[#22c55e]/10 text-[#22c55e] rounded-md text-sm mb-4"
          >
            Python Developer & Cloud Engineer
          </motion.div>
          <h1 className="text-5xl md:text-7xl font-bold tracking-tight">
            Hello, I'm <br/>
            <span className="text-[#22c55e]">Adil Khan</span>
          </h1>
          <p className="text-xl text-gray-400 max-w-2xl leading-relaxed">
            <TypewriterText text="Engineering scalable backend systems, robust APIs, and data processing pipelines." delay={500} />
          </p>
          <div className="flex flex-wrap gap-4 pt-4">
            <a href="#contact" className="px-6 py-3 bg-[#22c55e] text-[#0a0a0a] font-semibold rounded hover:bg-[#22c55e]/90 transition-colors flex items-center">
              <Mail size={18} className="mr-2" />
              Initialize Contact
            </a>
            <a href="https://github.com" target="_blank" rel="noreferrer" className="px-6 py-3 border border-[#333] hover:border-[#22c55e] hover:text-[#22c55e] rounded transition-colors flex items-center">
              <Github size={18} className="mr-2" />
              GitHub
            </a>
            <a href="https://www.linkedin.com/in/adilkhan47" target="_blank" rel="noreferrer" className="px-6 py-3 border border-[#333] hover:border-[#3b82f6] hover:text-[#3b82f6] rounded transition-colors flex items-center">
              <Linkedin size={18} className="mr-2" />
              LinkedIn
            </a>
          </div>
        </section>

        {/* About Section */}
        <section id="about" className="scroll-mt-32">
          <div className="flex items-center mb-8 text-xl font-semibold border-b border-[#333] pb-4">
            <span className="text-[#22c55e] mr-2">#</span> About.system
          </div>
          <div className="bg-[#111] border border-[#333] rounded-lg p-6 space-y-6">
            <div>
              <div className="flex items-center text-[#3b82f6] mb-2">
                <ChevronRight size={16} />
                <span>whoami</span>
              </div>
              <p className="text-gray-300 pl-4 leading-relaxed">
                I’m a passionate Python developer with over 5 years of experience in designing and building scalable backend systems using Python, SQL, Django and Flask frameworks. I have a proven track record of developing robust APIs, managing databases, and adhering to clean code practices.
              </p>
            </div>
            <div>
              <div className="flex items-center text-[#eab308] mb-2">
                <ChevronRight size={16} />
                <span>cat mission.txt</span>
              </div>
              <p className="text-gray-300 pl-4 leading-relaxed">
                Dedicated to delivering high-quality software solutions in collaboration with cross-functional teams. Currently focused on enhancing application functionality through data processing, data parsing and API development using Python, Flask, SQL, cloud formation, pipeline and AWS.
              </p>
            </div>
          </div>
        </section>

        {/* Skills Section */}
        <section id="skills" className="scroll-mt-32">
          <div className="flex items-center mb-8 text-xl font-semibold border-b border-[#333] pb-4">
            <span className="text-[#22c55e] mr-2">#</span> Skills.json
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-[#111] border border-[#333] rounded-lg p-6 hover:border-[#22c55e]/50 transition-colors">
              <div className="flex items-center mb-4 text-[#22c55e]">
                <Code2 size={24} className="mr-3" />
                <h3 className="text-lg font-semibold">Backend & APIs</h3>
              </div>
              <ul className="space-y-2 text-gray-400">
                <li>"Python"</li>
                <li>"Flask"</li>
                <li>"Django"</li>
                <li>"Django REST Framework"</li>
                <li>"Microservices"</li>
              </ul>
            </div>
            <div className="bg-[#111] border border-[#333] rounded-lg p-6 hover:border-[#3b82f6]/50 transition-colors">
              <div className="flex items-center mb-4 text-[#3b82f6]">
                <Cloud size={24} className="mr-3" />
                <h3 className="text-lg font-semibold">Cloud & DevOps</h3>
              </div>
              <ul className="space-y-2 text-gray-400">
                <li>"AWS Lambda"</li>
                <li>"AWS S3"</li>
                <li>"AWS SQS & SNS"</li>
                <li>"Microsoft Azure"</li>
                <li>"Pipelines"</li>
              </ul>
            </div>
            <div className="bg-[#111] border border-[#333] rounded-lg p-6 hover:border-[#eab308]/50 transition-colors">
              <div className="flex items-center mb-4 text-[#eab308]">
                <Database size={24} className="mr-3" />
                <h3 className="text-lg font-semibold">Data & DBs</h3>
              </div>
              <ul className="space-y-2 text-gray-400">
                <li>"PostgreSQL"</li>
                <li>"MySQL"</li>
                <li>"DynamoDB"</li>
                <li>"Snowflake"</li>
                <li>"Data Processing"</li>
              </ul>
            </div>
          </div>
        </section>

        {/* Experience Section */}
        <section id="experience" className="scroll-mt-32">
          <div className="flex items-center mb-8 text-xl font-semibold border-b border-[#333] pb-4">
            <span className="text-[#22c55e] mr-2">$</span> git log --stat --oneline
          </div>
          <div className="space-y-8 relative before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-[#333] before:to-transparent">
            
            {/* HCLTech */}
            <div className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
              <div className="flex items-center justify-center w-10 h-10 rounded-full border border-[#22c55e] bg-[#0a0a0a] text-[#22c55e] shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 shadow-[0_0_10px_rgba(34,197,94,0.2)] z-10">
                <Code2 size={18} />
              </div>
              <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] bg-[#111] border border-[#333] p-6 rounded-lg hover:border-[#22c55e]/50 transition-colors">
                <div className="flex flex-col md:flex-row md:items-center justify-between mb-2">
                  <h3 className="font-bold text-lg text-white">Lead Engineer</h3>
                  <span className="text-sm text-[#22c55e]">Jan 2024 - Present</span>
                </div>
                <div className="text-gray-400 mb-4 text-sm">HCLTech • Chennai, India</div>
                <ul className="list-disc list-inside text-sm text-gray-300 space-y-2">
                  <li>Develop end-to-end APIs using Flask, meeting strict 5-second SLAs.</li>
                  <li>Create robust AWS Lambda functions triggered by SQS events.</li>
                  <li>Optimize complex SQL queries in PostgreSQL and Snowflake.</li>
                  <li>Manage data processing tasks with Python for business decision-making.</li>
                </ul>
              </div>
            </div>

            {/* Buzzworks */}
            <div className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
              <div className="flex items-center justify-center w-10 h-10 rounded-full border border-[#333] bg-[#0a0a0a] text-gray-500 shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 z-10">
                <Database size={18} />
              </div>
              <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] bg-[#111] border border-[#333] p-6 rounded-lg hover:border-[#333] transition-colors">
                <div className="flex flex-col md:flex-row md:items-center justify-between mb-2">
                  <h3 className="font-bold text-lg text-white">Software Developer</h3>
                  <span className="text-sm text-gray-400">Oct 2023 - Jan 2024</span>
                </div>
                <div className="text-gray-400 mb-4 text-sm">Buzzworks Business Services • Pune, India</div>
                <ul className="list-disc list-inside text-sm text-gray-300 space-y-2">
                  <li>Developed and optimized SQL queries in PostgreSQL and Snowflake.</li>
                  <li>Created Python automation scripts to improve efficiency in data processing.</li>
                </ul>
              </div>
            </div>

            {/* A3 Services */}
            <div className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
              <div className="flex items-center justify-center w-10 h-10 rounded-full border border-[#333] bg-[#0a0a0a] text-gray-500 shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 z-10">
                <Cloud size={18} />
              </div>
              <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] bg-[#111] border border-[#333] p-6 rounded-lg hover:border-[#333] transition-colors">
                <div className="flex flex-col md:flex-row md:items-center justify-between mb-2">
                  <h3 className="font-bold text-lg text-white">Python Developer</h3>
                  <span className="text-sm text-gray-400">Aug 2022 - Sep 2023</span>
                </div>
                <div className="text-gray-400 mb-4 text-sm">A3 Services • Pune, India</div>
                <ul className="list-disc list-inside text-sm text-gray-300 space-y-2">
                  <li>Implemented secure authentication using OAuth for critical applications.</li>
                  <li>Provided technical support and resolved telecommunication network issues.</li>
                  <li>Utilized basic network monitoring tools to enhance network performance.</li>
                </ul>
              </div>
            </div>

            {/* OLATECH */}
            <div className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
              <div className="flex items-center justify-center w-10 h-10 rounded-full border border-[#333] bg-[#0a0a0a] text-gray-500 shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 z-10">
                <Terminal size={18} />
              </div>
              <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] bg-[#111] border border-[#333] p-6 rounded-lg hover:border-[#333] transition-colors">
                <div className="flex flex-col md:flex-row md:items-center justify-between mb-2">
                  <h3 className="font-bold text-lg text-white">Python Developer</h3>
                  <span className="text-sm text-gray-400">Jun 2021 - Aug 2022</span>
                </div>
                <div className="text-gray-400 mb-4 text-sm">OLATECH SOLUTIONS • Pune, India</div>
                <ul className="list-disc list-inside text-sm text-gray-300 space-y-2">
                  <li>Developed test strategies and procedures for OSS work.</li>
                  <li>Designed secure APIs for communication between AAA app and policy controller.</li>
                </ul>
              </div>
            </div>

          </div>
        </section>

        {/* Contact Section */}
        <section id="contact" className="scroll-mt-32">
          <div className="flex items-center mb-8 text-xl font-semibold border-b border-[#333] pb-4">
            <span className="text-[#22c55e] mr-2">$</span> ./contact.exe
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <div>
              <p className="text-gray-400 mb-8 leading-relaxed">
                I'm currently open to new opportunities. Whether you have a question or just want to say hi, I'll try my best to get back to you!
              </p>
              <div className="space-y-4">
                <a href="mailto:akhan8576800682@gmail.com" className="flex items-center text-gray-300 hover:text-[#22c55e] transition-colors">
                  <Mail size={20} className="mr-4" />
                  akhan8576800682@gmail.com
                </a>
                <a href="https://www.linkedin.com/in/adilkhan47" target="_blank" rel="noreferrer" className="flex items-center text-gray-300 hover:text-[#3b82f6] transition-colors">
                  <Linkedin size={20} className="mr-4" />
                  linkedin.com/in/adilkhan47
                </a>
                <a href="http://adilnawaz.pythonanywhere.com/" target="_blank" rel="noreferrer" className="flex items-center text-gray-300 hover:text-[#06b6d4] transition-colors">
                  <ExternalLink size={20} className="mr-4" />
                  adilnawaz.pythonanywhere.com
                </a>
              </div>
            </div>
            
            <div className="bg-[#111] border border-[#333] rounded-lg p-6 relative overflow-hidden">
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-[#22c55e] to-[#3b82f6]"></div>
              <form onSubmit={handleContactSubmit} className="space-y-4">
                <div>
                  <label htmlFor="name" className="block text-sm text-gray-400 mb-1">Name</label>
                  <input 
                    type="text" 
                    id="name"
                    required
                    value={contactForm.name}
                    onChange={(e) => setContactForm({...contactForm, name: e.target.value})}
                    className="w-full bg-[#0a0a0a] border border-[#333] rounded px-4 py-2 text-white focus:outline-none focus:border-[#22c55e] transition-colors"
                    placeholder="John Doe"
                  />
                </div>
                <div>
                  <label htmlFor="email" className="block text-sm text-gray-400 mb-1">Email</label>
                  <input 
                    type="email" 
                    id="email"
                    required
                    value={contactForm.email}
                    onChange={(e) => setContactForm({...contactForm, email: e.target.value})}
                    className="w-full bg-[#0a0a0a] border border-[#333] rounded px-4 py-2 text-white focus:outline-none focus:border-[#22c55e] transition-colors"
                    placeholder="john@example.com"
                  />
                </div>
                <div>
                  <label htmlFor="message" className="block text-sm text-gray-400 mb-1">Message</label>
                  <textarea 
                    id="message"
                    required
                    rows={4}
                    value={contactForm.message}
                    onChange={(e) => setContactForm({...contactForm, message: e.target.value})}
                    className="w-full bg-[#0a0a0a] border border-[#333] rounded px-4 py-2 text-white focus:outline-none focus:border-[#22c55e] transition-colors resize-none"
                    placeholder="Hello Adil..."
                  ></textarea>
                </div>
                <button 
                  type="submit" 
                  disabled={submitStatus === 'submitting'}
                  className="w-full bg-[#22c55e] text-[#0a0a0a] font-semibold py-2 rounded hover:bg-[#22c55e]/90 transition-colors flex items-center justify-center disabled:opacity-50"
                >
                  {submitStatus === 'submitting' ? (
                    <span className="animate-pulse">Sending...</span>
                  ) : submitStatus === 'success' ? (
                    <span>Message Sent!</span>
                  ) : submitStatus === 'error' ? (
                    <span>Error Sending</span>
                  ) : (
                    <>
                      <Send size={18} className="mr-2" />
                      Send Message
                    </>
                  )}
                </button>
              </form>
            </div>
          </div>
        </section>

      </main>

      <footer className="border-t border-[#333] py-8 text-center text-sm text-gray-500">
        <p>Built with React, Tailwind & Express</p>
        <p className="mt-2">© {new Date().getFullYear()} Adil Khan. All rights reserved.</p>
      </footer>
    </div>
  );
}
