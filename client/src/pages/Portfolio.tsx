import { useState, useEffect } from 'react';
import { Menu, X, Github, Linkedin, Mail, ExternalLink, Code2, Palette, Database, Smartphone, Globe, Terminal, Moon, Sun, Download, Send } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { useTheme } from '@/components/ThemeProvider';
import { AnimatedCounter } from '@/components/AnimatedCounter';
import { useToast } from '@/hooks/use-toast';
import heroImage from '@assets/generated_images/Hero_background_workspace_image_8da87541.png';
import project1Image from '@assets/generated_images/Project_1_web_dashboard_dbc0c7f3.png';
import project2Image from '@assets/generated_images/Project_2_mobile_app_ecf41fe5.png';
import project3Image from '@assets/generated_images/Project_3_portfolio_design_d4aa34b5.png';
import profileImage from '@assets/generated_images/Professional_profile_photo_93b86779.png';

const navLinks = [
  { name: 'Home', href: '#home' },
  { name: 'About', href: '#about' },
  { name: 'Projects', href: '#projects' },
  { name: 'Skills', href: '#skills' },
  { name: 'Contact', href: '#contact' },
];

const projects = [
  {
    id: 1,
    title: 'Analytics Dashboard',
    category: 'Web Application',
    description: 'A comprehensive analytics platform with real-time data visualization, interactive charts, and customizable reporting features for business intelligence.',
    longDescription: 'Built a full-stack analytics platform that processes over 1 million data points daily. Features include real-time data streaming, customizable dashboards with drag-and-drop widgets, advanced filtering and segmentation, exportable reports in multiple formats, and role-based access control. The platform reduced report generation time by 70% and improved decision-making speed for business teams.',
    image: project1Image,
    technologies: ['React', 'TypeScript', 'D3.js', 'Node.js', 'PostgreSQL'],
    challenges: 'Optimizing real-time data rendering and managing complex state across multiple dashboard widgets',
    outcome: '70% faster reporting, 50K+ monthly active users',
    github: '#',
    demo: '#',
  },
  {
    id: 2,
    title: 'E-Commerce Mobile App',
    category: 'Mobile Development',
    description: 'Modern shopping application with seamless checkout, product recommendations, and personalized user experience across iOS and Android platforms.',
    longDescription: 'Developed a cross-platform mobile commerce application featuring advanced product discovery, AI-powered recommendations, seamless payment integration with multiple providers, offline mode support, and push notification system. Implemented sophisticated caching strategies to ensure smooth performance even on slower connections.',
    image: project2Image,
    technologies: ['React Native', 'Redux', 'Firebase', 'Stripe'],
    challenges: 'Ensuring consistent UX across iOS and Android while maintaining native performance',
    outcome: '4.8★ rating, 100K+ downloads in first 3 months',
    github: '#',
    demo: '#',
  },
  {
    id: 3,
    title: 'Creative Portfolio CMS',
    category: 'Full Stack',
    description: 'Content management system designed for creative professionals with drag-and-drop interface, media galleries, and customizable templates.',
    longDescription: 'Created a modern content management system tailored for creative professionals. Features include intuitive drag-and-drop page builder, media library with intelligent organization, template marketplace, SEO optimization tools, and performance analytics. The system supports multiple media types and includes built-in image optimization and CDN integration for fast loading times.',
    image: project3Image,
    technologies: ['Next.js', 'Tailwind CSS', 'Prisma', 'AWS S3'],
    challenges: 'Building a flexible yet performant page builder that works with various content types',
    outcome: 'Reduced content publishing time by 80%, used by 500+ creators',
    github: '#',
    demo: '#',
  },
];

const skills = [
  { name: 'React & Next.js', icon: Code2, category: 'Frontend' },
  { name: 'TypeScript', icon: Terminal, category: 'Frontend' },
  { name: 'Tailwind CSS', icon: Palette, category: 'Frontend' },
  { name: 'Node.js & Express', icon: Database, category: 'Backend' },
  { name: 'PostgreSQL & MongoDB', icon: Database, category: 'Backend' },
  { name: 'REST & GraphQL APIs', icon: Globe, category: 'Backend' },
  { name: 'React Native', icon: Smartphone, category: 'Mobile' },
  { name: 'AWS & Docker', icon: Globe, category: 'Tools' },
];

export default function Portfolio() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [selectedProject, setSelectedProject] = useState<typeof projects[0] | null>(null);
  const [contactForm, setContactForm] = useState({ name: '', email: '', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { theme, toggleTheme } = useTheme();
  const { toast } = useToast();

  useEffect(() => {
    const handleScroll = () => {
      const sections = ['home', 'about', 'projects', 'skills', 'contact'];
      const scrollPosition = window.scrollY + 100;

      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const { offsetTop, offsetHeight } = element;
          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsMenuOpen(false);
    }
  };

  const handleContactSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate form submission
    await new Promise(resolve => setTimeout(resolve, 1000));

    toast({
      title: "Message sent!",
      description: "Thanks for reaching out. I'll get back to you soon!",
    });

    setContactForm({ name: '', email: '', message: '' });
    setIsSubmitting(false);
  };

  const handleDownloadResume = () => {
    toast({
      title: "Resume download started",
      description: "Your download will begin shortly.",
    });
    // In a real app, this would download an actual PDF file
    const link = document.createElement('a');
    link.href = '#';
    link.download = 'Alex_Morgan_Resume.pdf';
    link.click();
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 bg-background/80 backdrop-blur-md border-b border-border">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <a 
              href="#home" 
              onClick={(e) => { e.preventDefault(); scrollToSection('#home'); }}
              className="text-xl font-bold font-[family-name:var(--font-sans)] tracking-tight"
              data-testid="link-logo"
            >
              Alex Morgan
            </a>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center gap-8">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={(e) => { e.preventDefault(); scrollToSection(link.href); }}
                  className={`text-sm font-medium transition-colors hover:text-primary relative ${
                    activeSection === link.href.slice(1) ? 'text-primary' : 'text-muted-foreground'
                  }`}
                  data-testid={`link-nav-${link.name.toLowerCase()}`}
                >
                  {link.name}
                  {activeSection === link.href.slice(1) && (
                    <span className="absolute -bottom-[21px] left-0 right-0 h-0.5 bg-primary" />
                  )}
                </a>
              ))}
              <Button
                variant="ghost"
                size="icon"
                onClick={toggleTheme}
                aria-label="Toggle theme"
                data-testid="button-theme-toggle"
              >
                {theme === 'light' ? <Moon size={20} /> : <Sun size={20} />}
              </Button>
            </div>

            {/* Mobile Menu Button */}
            <div className="md:hidden flex items-center gap-2">
              <Button
                variant="ghost"
                size="icon"
                onClick={toggleTheme}
                aria-label="Toggle theme"
                data-testid="button-theme-toggle-mobile"
              >
                {theme === 'light' ? <Moon size={20} /> : <Sun size={20} />}
              </Button>
              <button
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="p-2"
                aria-label="Toggle menu"
                data-testid="button-menu-toggle"
              >
                {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
            </div>
          </div>

          {/* Mobile Navigation */}
          {isMenuOpen && (
            <div className="md:hidden py-4 border-t border-border">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={(e) => { e.preventDefault(); scrollToSection(link.href); }}
                  className={`block py-2 text-sm font-medium ${
                    activeSection === link.href.slice(1) ? 'text-primary' : 'text-muted-foreground'
                  }`}
                  data-testid={`link-mobile-${link.name.toLowerCase()}`}
                >
                  {link.name}
                </a>
              ))}
            </div>
          )}
        </div>
      </nav>

      {/* Hero Section */}
      <section id="home" className="relative min-h-[90vh] flex items-center pt-16">
        <div className="absolute inset-0 z-0">
          <img 
            src={heroImage} 
            alt="Workspace background" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-background/90 backdrop-blur-sm" />
        </div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 py-24 lg:py-32">
          <div className="max-w-4xl">
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold mb-6 font-[family-name:var(--font-sans)] tracking-tight" data-testid="text-hero-name">
              Alex Morgan
            </h1>
            <p className="text-2xl md:text-3xl lg:text-4xl font-semibold text-primary mb-8 font-[family-name:'Space_Grotesk',var(--font-sans)]" data-testid="text-hero-title">
              Full Stack Developer
            </p>
            <p className="text-lg md:text-xl text-muted-foreground mb-12 max-w-2xl leading-relaxed" data-testid="text-hero-tagline">
              Crafting elegant solutions through clean code and thoughtful design. 
              Specializing in modern web applications that deliver exceptional user experiences.
            </p>
            <div className="flex flex-wrap gap-4">
              <Button 
                size="lg" 
                onClick={() => scrollToSection('#projects')}
                className="text-base"
                data-testid="button-view-work"
              >
                View My Work
              </Button>
              <Button 
                size="lg" 
                variant="outline"
                onClick={() => scrollToSection('#contact')}
                className="text-base"
                data-testid="button-get-in-touch"
              >
                Get In Touch
              </Button>
              <Button 
                size="lg" 
                variant="secondary"
                onClick={handleDownloadResume}
                className="text-base"
                data-testid="button-download-resume"
              >
                <Download size={18} className="mr-2" />
                Download Resume
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-24 lg:py-32 bg-card/30">
        <div className="max-w-4xl mx-auto px-6 lg:px-8">
          <h2 className="text-4xl md:text-5xl font-bold mb-16 text-center font-[family-name:'Space_Grotesk',var(--font-sans)]" data-testid="text-about-heading">
            About Me
          </h2>
          
          <div className="flex flex-col md:flex-row items-center gap-12 mb-12">
            <img 
              src={profileImage} 
              alt="Alex Morgan profile" 
              className="w-48 h-48 md:w-64 md:h-64 rounded-full object-cover shadow-lg"
              data-testid="img-profile"
            />
            
            <div className="flex-1">
              <p className="text-lg text-foreground/90 mb-6 leading-relaxed" data-testid="text-about-bio-1">
                Hi! I'm Alex, a passionate full stack developer with over 5 years of experience 
                building web applications that make a difference. I love turning complex problems 
                into simple, beautiful, and intuitive solutions.
              </p>
              <p className="text-lg text-foreground/90 mb-6 leading-relaxed" data-testid="text-about-bio-2">
                When I'm not coding, you'll find me exploring new technologies, contributing to 
                open source projects, or sharing knowledge through technical writing and mentoring.
              </p>
              <p className="text-lg text-foreground/90 leading-relaxed" data-testid="text-about-bio-3">
                I believe in writing clean, maintainable code and creating products that users love. 
                Let's build something amazing together!
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12">
            <Card>
              <CardContent className="p-6 text-center">
                <AnimatedCounter end={5} suffix="+" testId="text-stat-experience" />
                <div className="text-sm text-muted-foreground">Years Experience</div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-6 text-center">
                <AnimatedCounter end={50} suffix="+" testId="text-stat-projects" />
                <div className="text-sm text-muted-foreground">Projects Completed</div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-6 text-center">
                <AnimatedCounter end={30} suffix="+" testId="text-stat-clients" />
                <div className="text-sm text-muted-foreground">Happy Clients</div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-24 lg:py-32">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-center font-[family-name:'Space_Grotesk',var(--font-sans)]" data-testid="text-projects-heading">
            Featured Projects
          </h2>
          <p className="text-lg text-muted-foreground text-center mb-16 max-w-2xl mx-auto">
            A selection of my recent work showcasing different technologies and approaches to solving real-world problems.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {projects.map((project) => (
              <Card 
                key={project.id} 
                className="group overflow-hidden hover:shadow-lg transition-all duration-300"
                data-testid={`card-project-${project.id}`}
              >
                <div className="relative overflow-hidden aspect-video">
                  <img 
                    src={project.image} 
                    alt={project.title}
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                    data-testid={`img-project-${project.id}`}
                  />
                </div>
                <CardContent className="p-6">
                  <Badge className="mb-3" variant="secondary" data-testid={`badge-category-${project.id}`}>
                    {project.category}
                  </Badge>
                  <h3 className="text-2xl font-semibold mb-3" data-testid={`text-project-title-${project.id}`}>
                    {project.title}
                  </h3>
                  <p className="text-muted-foreground mb-4 leading-relaxed" data-testid={`text-project-description-${project.id}`}>
                    {project.description}
                  </p>
                  <div className="flex flex-wrap gap-2 mb-6">
                    {project.technologies.map((tech) => (
                      <Badge key={tech} variant="outline" className="text-xs" data-testid={`badge-tech-${project.id}-${tech.toLowerCase()}`}>
                        {tech}
                      </Badge>
                    ))}
                  </div>
                  <div className="flex gap-3">
                    <Button 
                      size="sm" 
                      variant="default"
                      onClick={() => setSelectedProject(project)}
                      data-testid={`button-view-details-${project.id}`}
                    >
                      View Details
                    </Button>
                    <Button size="sm" variant="outline" asChild data-testid={`button-demo-${project.id}`}>
                      <a href={project.demo} target="_blank" rel="noopener noreferrer">
                        <ExternalLink size={16} className="mr-2" />
                        Demo
                      </a>
                    </Button>
                    <Button size="sm" variant="outline" asChild data-testid={`button-github-${project.id}`}>
                      <a href={project.github} target="_blank" rel="noopener noreferrer">
                        <Github size={16} className="mr-2" />
                        Code
                      </a>
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="py-24 lg:py-32 bg-card/30">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-center font-[family-name:'Space_Grotesk',var(--font-sans)]" data-testid="text-skills-heading">
            Technical Skills
          </h2>
          <p className="text-lg text-muted-foreground text-center mb-16 max-w-2xl mx-auto">
            Technologies and tools I use to bring ideas to life.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {skills.map((skill) => (
              <Card 
                key={skill.name}
                className="group hover:shadow-lg transition-all duration-300 hover:border-primary/50"
                data-testid={`card-skill-${skill.name.toLowerCase().replace(/\s+/g, '-')}`}
              >
                <CardContent className="p-6 flex flex-col items-center text-center">
                  <div className="mb-4 p-3 rounded-lg bg-primary/10 text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                    <skill.icon size={32} />
                  </div>
                  <h3 className="font-semibold mb-2" data-testid={`text-skill-name-${skill.name.toLowerCase().replace(/\s+/g, '-')}`}>
                    {skill.name}
                  </h3>
                  <p className="text-sm text-muted-foreground">{skill.category}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-24 lg:py-32">
        <div className="max-w-4xl mx-auto px-6 lg:px-8 text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 font-[family-name:'Space_Grotesk',var(--font-sans)]" data-testid="text-contact-heading">
            Let's Work Together
          </h2>
          <p className="text-lg text-muted-foreground mb-12 max-w-2xl mx-auto leading-relaxed">
            I'm always interested in hearing about new projects and opportunities. 
            Whether you have a question or just want to say hi, feel free to reach out!
          </p>

          <div className="mb-12">
            <form onSubmit={handleContactSubmit} className="max-w-xl mx-auto space-y-6 text-left">
              <div>
                <Label htmlFor="name" className="text-base">Name</Label>
                <Input
                  id="name"
                  type="text"
                  value={contactForm.name}
                  onChange={(e) => setContactForm({ ...contactForm, name: e.target.value })}
                  placeholder="Your name"
                  required
                  className="mt-2"
                  data-testid="input-contact-name"
                />
              </div>
              <div>
                <Label htmlFor="email" className="text-base">Email</Label>
                <Input
                  id="email"
                  type="email"
                  value={contactForm.email}
                  onChange={(e) => setContactForm({ ...contactForm, email: e.target.value })}
                  placeholder="your.email@example.com"
                  required
                  className="mt-2"
                  data-testid="input-contact-email"
                />
              </div>
              <div>
                <Label htmlFor="message" className="text-base">Message</Label>
                <Textarea
                  id="message"
                  value={contactForm.message}
                  onChange={(e) => setContactForm({ ...contactForm, message: e.target.value })}
                  placeholder="Tell me about your project..."
                  required
                  rows={5}
                  className="mt-2"
                  data-testid="textarea-contact-message"
                />
              </div>
              <Button 
                type="submit" 
                size="lg" 
                className="w-full"
                disabled={isSubmitting}
                data-testid="button-submit-contact"
              >
                {isSubmitting ? 'Sending...' : (
                  <>
                    <Send size={18} className="mr-2" />
                    Send Message
                  </>
                )}
              </Button>
            </form>
          </div>

          <div className="flex flex-col items-center gap-6">
            <div className="text-sm text-muted-foreground">Or reach out directly</div>
            <a 
              href="mailto:alex.morgan@example.com" 
              className="text-xl md:text-2xl font-semibold text-primary hover:underline transition-all"
              data-testid="link-email"
            >
              alex.morgan@example.com
            </a>

            <div className="flex gap-6">
              <Button size="lg" variant="outline" asChild data-testid="button-github">
                <a href="https://github.com" target="_blank" rel="noopener noreferrer" aria-label="GitHub">
                  <Github size={24} />
                </a>
              </Button>
              <Button size="lg" variant="outline" asChild data-testid="button-linkedin">
                <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
                  <Linkedin size={24} />
                </a>
              </Button>
              <Button size="lg" variant="outline" asChild data-testid="button-mail">
                <a href="mailto:alex.morgan@example.com" aria-label="Email">
                  <Mail size={24} />
                </a>
              </Button>
            </div>
          </div>

          <div className="mt-16 pt-8 border-t border-border">
            <p className="text-sm text-muted-foreground" data-testid="text-copyright">
              © 2025 Alex Morgan. All rights reserved.
            </p>
            <div className="flex justify-center gap-6 mt-4">
              {navLinks.slice(0, -1).map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={(e) => { e.preventDefault(); scrollToSection(link.href); }}
                  className="text-sm text-muted-foreground hover:text-primary transition-colors"
                  data-testid={`link-footer-${link.name.toLowerCase()}`}
                >
                  {link.name}
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Project Details Modal */}
      <Dialog open={!!selectedProject} onOpenChange={(open) => !open && setSelectedProject(null)}>
        <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto" data-testid="dialog-project-details">
          {selectedProject && (
            <>
              <DialogHeader>
                <DialogTitle className="text-3xl font-bold" data-testid="text-modal-project-title">
                  {selectedProject.title}
                </DialogTitle>
                <DialogDescription className="text-base" data-testid="text-modal-project-category">
                  {selectedProject.category}
                </DialogDescription>
              </DialogHeader>

              <div className="space-y-6">
                <img 
                  src={selectedProject.image} 
                  alt={selectedProject.title}
                  className="w-full rounded-lg"
                  data-testid="img-modal-project"
                />

                <div>
                  <h3 className="text-xl font-semibold mb-3">Overview</h3>
                  <p className="text-muted-foreground leading-relaxed" data-testid="text-modal-project-long-description">
                    {selectedProject.longDescription}
                  </p>
                </div>

                <div>
                  <h3 className="text-xl font-semibold mb-3">Technologies Used</h3>
                  <div className="flex flex-wrap gap-2">
                    {selectedProject.technologies.map((tech) => (
                      <Badge key={tech} variant="secondary" className="text-sm" data-testid={`badge-modal-tech-${tech.toLowerCase()}`}>
                        {tech}
                      </Badge>
                    ))}
                  </div>
                </div>

                <div>
                  <h3 className="text-xl font-semibold mb-3">Key Challenges</h3>
                  <p className="text-muted-foreground leading-relaxed" data-testid="text-modal-project-challenges">
                    {selectedProject.challenges}
                  </p>
                </div>

                <div>
                  <h3 className="text-xl font-semibold mb-3">Outcome</h3>
                  <p className="text-muted-foreground leading-relaxed" data-testid="text-modal-project-outcome">
                    {selectedProject.outcome}
                  </p>
                </div>

                <div className="flex gap-4 pt-4">
                  <Button size="lg" asChild className="flex-1" data-testid="button-modal-demo">
                    <a href={selectedProject.demo} target="_blank" rel="noopener noreferrer">
                      <ExternalLink size={18} className="mr-2" />
                      View Live Demo
                    </a>
                  </Button>
                  <Button size="lg" variant="outline" asChild className="flex-1" data-testid="button-modal-github">
                    <a href={selectedProject.github} target="_blank" rel="noopener noreferrer">
                      <Github size={18} className="mr-2" />
                      View Code
                    </a>
                  </Button>
                </div>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
