import React, { useEffect } from 'react';
import './App.css';

function App() {
  const [scrolled, setScrolled] = React.useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    
    const observerOptions = {
      threshold: 0.1
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.style.opacity = "1";
          entry.target.style.transform = "translateY(0)";
        }
      });
    }, observerOptions);

    document.querySelectorAll('section').forEach(section => {
      observer.observe(section);
    });

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="portfolio">
      {/* Background Glow */}
      <div className="bg-glow"></div>
      
      {/* Navigation */}
      <nav className={`glass ${scrolled ? 'nav-scrolled' : ''}`}>
        <div className="nav-content">
          <div className="logo">AZ<span>.</span></div>
          <div className="nav-links">
            <a href="#about">About</a>
            <a href="#skills">Skills</a>
            <a href="#projects">Projects</a>
            <a href="#contact" className="btn-primary">Contact Me</a>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <header className="hero" style={{ backgroundImage: `linear-gradient(rgba(255, 255, 255, 0.5), rgba(248, 250, 252, 0.9)), url('/hero-light-bg.png')` }}>
        <div className="hero-content">
          <span className="badge">Available for Work</span>
          <h1 className="hero-title">
            I'm <span className="text-gradient">Aysha Zuniya</span><br />
            Full-Stack Developer
          </h1>
          <p className="hero-subtitle">
            Crafting high-performance, scalable web applications with a focus on user-centric design and efficient code.
          </p>
          <div className="hero-cta">
            <a href="#projects" className="btn-main">View My Work</a>
            <a href="/AYSHA ZUNIYA FULL-STACKDEVELOPER.pdf" download className="btn-secondary">Download CV</a>
            <div className="social-icons">
              <a href="mailto:ayshazuniya06@gmail.com"><i className="fas fa-envelope"></i></a>
              <a href="https://www.linkedin.com/in/aysha-zuniya-ab7345378" target="_blank" rel="noopener noreferrer"><i className="fab fa-linkedin"></i></a>
              <a href="tel:8139016688"><i className="fas fa-phone"></i></a>
            </div>
          </div>
        </div>
      </header>

      {/* About Section */}
      <section id="about" className="about-section">
        <div className="section-header">
          <span className="section-tag">About Me</span>
          <h2>Professional Summary</h2>
        </div>
        <div className="glass about-card">
          <p>
            Self-motivated and detail-oriented Full-Stack Developer with hands-on experience in building dynamic, 
            scalable, and high-performance web applications. Proficient in both front-end and back-end technologies, 
            with strong problem-solving, debugging, and collaborative skills. 
            Passionate about delivering efficient, responsive, and user-centric solutions that meet business goals 
            and exceed client expectations.
          </p>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="skills-section">
        <div className="section-header">
          <span className="section-tag">Tech Stack</span>
          <h2>Technical Skills</h2>
        </div>
        <div className="skills-grid">
          <div className="skill-category glass">
            <h3><i className="fas fa-code"></i> Frontend</h3>
            <div className="tags">
              {['HTML', 'CSS', 'JavaScript', 'TypeScript', 'React', 'Redux', 'Next.js', 'Bootstrap', 'Tailwind CSS', 'MUI'].map(skill => (
                <span key={skill} className="tag">{skill}</span>
              ))}
            </div>
          </div>
          <div className="skill-category glass">
            <h3><i className="fas fa-server"></i> Backend</h3>
            <div className="tags">
              {['Python', 'Node.js', 'Django', 'Flask'].map(skill => (
                <span key={skill} className="tag">{skill}</span>
              ))}
            </div>
          </div>
          <div className="skill-category glass">
            <h3><i className="fas fa-database"></i> Database</h3>
            <div className="tags">
              <span className="tag">PostgreSQL</span>
            </div>
          </div>
          <div className="skill-category glass">
            <h3><i className="fas fa-tools"></i> Tools</h3>
            <div className="tags">
              {['Git', 'VS Code', 'RESTful APIs', 'Responsive Design', 'Version Control'].map(skill => (
                <span key={skill} className="tag">{skill}</span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section id="projects" className="experience-section">
        <div className="section-header">
          <span className="section-tag">Experience</span>
          <h2>Work & Projects</h2>
        </div>
        <div className="experience-timeline">
          <div className="experience-item glass">
            <div className="exp-header">
              <div className="exp-info">
                <h3>Full-Stack Developer Intern</h3>
                <p className="company">Upcode Software Labs | July 2025 – Present</p>
              </div>
              <span className="location">Kannur, Kerala</span>
            </div>
            <ul className="exp-details">
              <li>Developed responsive admin and e-commerce applications using Next.js, React.js, and Bootstrap.</li>
              <li>Integrated RESTful APIs for real-time data interaction and enhanced application performance.</li>
              <li>Collaborated on UI/UX design improvements and maintained version control using Git.</li>
              <li>Led a real-world CRM application by developing both frontend and backend, implementing customer and lead management features using python Flask, React.js, Tailwind CSS, and PostgreSQL.</li>
            </ul>
          </div>
        </div>

        <div className="section-header" style={{ marginTop: '60px' }}>
          <span className="section-tag">Portfolio</span>
          <h2>Featured Projects</h2>
        </div>
        <div className="projects-grid">
          <div className="project-card glass">
            <div className="project-image" style={{ backgroundImage: "url('/ecommerce-preview.png')" }}>
              <div className="project-overlay">
                <a href="https://main-ecommerce-frontend.vercel.app/" target="_blank" rel="noopener noreferrer" className="btn-view">Live Demo</a>
              </div>
            </div>
            <div className="project-content">
              <h3>Main E-commerce Platform</h3>
              <p>A full-featured e-commerce solution with dynamic product listing, cart functionality, and responsive design.</p>
              <div className="tags">
                <span className="tag">React</span>
                <span className="tag">Tailwind</span>
                <span className="tag">API Integration</span>
              </div>
            </div>
          </div>
          <div className="project-card glass">
            <div className="project-image" style={{ backgroundImage: "url('/nextjs-preview.png')" }}>
              <div className="project-overlay">
                <a href="https://next-page-router-jqwc.vercel.app/" target="_blank" rel="noopener noreferrer" className="btn-view">Live Demo</a>
              </div>
            </div>
            <div className="project-content">
              <h3>Next.js Page Router Project</h3>
              <p>A modern web application demonstrating efficient routing, state management, and optimized performance using Next.js.</p>
              <div className="tags">
                <span className="tag">Next.js</span>
                <span className="tag">JavaScript</span>
                <span className="tag">Vercel</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Awards Section */}
      <section className="awards-section">
        <div className="section-header">
          <span className="section-tag">Achievements</span>
          <h2>Awards</h2>
        </div>
        <div className="award-card glass">
          <div className="award-icon"><i className="fas fa-trophy"></i></div>
          <div className="award-content">
            <h3>HackSprint 2025 (Upcode Software Labs) – Secured 1st Place</h3>
            <p>Won first prize in the 3-day HackSprint 2025 event focused on innovative web solutions, demonstrating creativity, problem-solving, and strong technical contribution.</p>
          </div>
        </div>
      </section>

      {/* Education Section */}
      <section className="education-section">
        <div className="section-header">
          <span className="section-tag">Education</span>
          <h2>Learning Journey</h2>
        </div>
        <div className="education-item glass">
          <div className="edu-info">
            <h3>Higher Secondary (+2)</h3>
            <p>GHSS Thalassery | Jun 2023 – Mar 2025</p>
          </div>
          <span className="location">Thalassery, Kerala</span>
        </div>
      </section>

      {/* Footer / Contact */}
      <footer id="contact" className="footer">
        <div className="footer-content glass">
          <h2>Let's build something <span className="text-gradient">extraordinary</span>.</h2>
          <p>I'm always open to new opportunities and collaborations.</p>
          <div className="footer-links">
            <a href="mailto:ayshazuniya06@gmail.com" className="contact-link">
              <i className="fas fa-envelope"></i> ayshazuniya06@gmail.com
            </a>
            <a href="https://www.linkedin.com/in/aysha-zuniya-ab7345378" target="_blank" rel="noopener noreferrer" className="contact-link">
              <i className="fab fa-linkedin"></i> LinkedIn Profile
            </a>
            <a href="tel:8139016688" className="contact-link">
              <i className="fas fa-phone"></i> +91 8139016688
            </a>
          </div>
          <div className="footer-bottom">
            <p>&copy; 2026 Aysha Zuniya. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
