import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Github, Linkedin, Mail, Code2, Dumbbell, Music, Award, ExternalLink } from "lucide-react";

const Index = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const skills = [
    { name: "React", level: 90 },
    { name: "JavaScript", level: 85 },
    { name: "Python", level: 80 },
    { name: "C/C++", level: 85 },
    { name: "Web Development", level: 88 },
    { name: "System Software", level: 75 },
  ];

  const projects = [
    {
      title: "8086 Online Compiler",
      description: "Platform-independent compiler built with React, WebAssembly, and Rust. Includes web and CLI versions.",
      tech: ["React", "WebAssembly", "Rust"],
      github: "https://github.com/KaivalPatel1051",
    },
    {
      title: "Complex Traffic Signal System",
      description: "IoT-based smart signal project combining hardware and logic design under Dr. Deepak Sahu.",
      tech: ["IoT", "Hardware", "Logic Design"],
      github: "https://github.com/KaivalPatel1051",
    },
    {
      title: "Cab Booking Portal",
      description: "Full-stack web project for managing ride bookings and users with interactive UI.",
      tech: ["Full Stack", "React", "Database"],
      github: "https://github.com/KaivalPatel1051",
    },
    {
      title: "AI Product Ad Generator",
      description: "Concept project for generating animated ads using user face, voice, and product images.",
      tech: ["AI", "Animation", "Computer Vision"],
      github: "https://github.com/KaivalPatel1051",
    },
  ];

  const certifications = [
    "AI-Powered Performance Ads Certification (Google)",
    "Music Club Performer - LNMIIT Jaipur",
    "Tata Technologies Innovent Hackathon 2025 Participant",
  ];

  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden">
      {/* Animated background particles */}
      <div className="fixed inset-0 z-0">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,hsl(var(--primary)/0.1),transparent_50%)]" />
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/10 rounded-full blur-3xl animate-float" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-accent/10 rounded-full blur-3xl animate-float" style={{ animationDelay: "1s" }} />
      </div>

      {/* Hero Section */}
      <section className="relative z-10 min-h-screen flex items-center justify-center px-4">
        <div className={`max-w-6xl mx-auto text-center transition-all duration-1000 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}>
          <div className="mb-6 inline-block">
            <Badge className="text-lg px-6 py-2 bg-primary/20 border-primary/50 text-primary hover:bg-primary/30 animate-glow-pulse">
              Available for Opportunities
            </Badge>
          </div>
          
          <h1 className="text-6xl md:text-8xl font-orbitron font-black mb-6 bg-gradient-to-r from-[hsl(var(--neon-purple))] via-[hsl(var(--neon-cyan))] to-[hsl(var(--neon-pink))] bg-clip-text text-transparent animate-gradient-shift bg-[length:200%_auto] tracking-tight drop-shadow-[0_0_30px_rgba(168,85,247,0.5)]">
            RISHI PAREKH
          </h1>
          
          <div className="text-2xl md:text-3xl mb-8 text-[hsl(var(--neon-cyan))] font-orbitron font-semibold tracking-wider drop-shadow-[0_0_20px_rgba(34,211,238,0.6)]">
            &lt; Coder | Singer | Gym Freak /&gt;
          </div>
          
          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-10 leading-relaxed">
            Computer Engineering student at PDEU, Gandhinagar. Building intelligent software, exploring AI & compilers, 
            and living with discipline both in code and in life.
          </p>
          
          <div className="flex gap-4 justify-center flex-wrap">
            <Button 
              size="lg" 
              className="bg-gradient-to-r from-primary to-accent text-primary-foreground hover:shadow-[var(--glow-primary)] transition-all duration-300 hover:scale-105"
              asChild
            >
              <a href="https://www.linkedin.com/in/kaival-patel-358bb6299/" target="_blank" rel="noopener noreferrer">
                <Linkedin className="mr-2 h-5 w-5" />
                Connect on LinkedIn
              </a>
            </Button>
            <Button 
              size="lg" 
              variant="outline"
              className="border-primary/50 text-foreground hover:bg-primary/10 hover:border-primary hover:shadow-[var(--glow-cyan)] transition-all duration-300 hover:scale-105"
              asChild
            >
              <a href="https://github.com/KaivalPatel1051" target="_blank" rel="noopener noreferrer">
                <Github className="mr-2 h-5 w-5" />
                View GitHub
              </a>
            </Button>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="relative z-10 py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold mb-12 text-center bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
            About Me
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            <Card className="p-8 bg-card border-primary/20 hover:border-primary/50 transition-all duration-300 hover:shadow-[var(--glow-primary)] group">
              <div className="flex flex-col items-center text-center">
                <Code2 className="h-16 w-16 text-primary mb-4 group-hover:scale-110 transition-transform duration-300" />
                <h3 className="text-2xl font-semibold mb-3 text-foreground">Developer</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Passionate about building intelligent software tools. Skilled in web development, C/C++, Python, 
                  and exploring AI & compiler technologies.
                </p>
              </div>
            </Card>
            
            <Card className="p-8 bg-card border-accent/20 hover:border-accent/50 transition-all duration-300 hover:shadow-[var(--glow-cyan)] group">
              <div className="flex flex-col items-center text-center">
                <Music className="h-16 w-16 text-accent mb-4 group-hover:scale-110 transition-transform duration-300" />
                <h3 className="text-2xl font-semibold mb-3 text-foreground">Singer</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Music club performer who has graced stages at LNMIIT Jaipur. 
                  Expressing creativity through melody and rhythm.
                </p>
              </div>
            </Card>
            
            <Card className="p-8 bg-card border-[hsl(var(--neon-pink))]/20 hover:border-[hsl(var(--neon-pink))]/50 transition-all duration-300 hover:shadow-[0_0_20px_hsl(var(--neon-pink)/0.5)] group">
              <div className="flex flex-col items-center text-center">
                <Dumbbell className="h-16 w-16 text-[hsl(var(--neon-pink))] mb-4 group-hover:scale-110 transition-transform duration-300" />
                <h3 className="text-2xl font-semibold mb-3 text-foreground">Athlete</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Dedicated gym athlete and cricket enthusiast. 
                  Believing in discipline and strength in both code and life.
                </p>
              </div>
            </Card>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section className="relative z-10 py-20 px-4 bg-muted/30">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold mb-12 text-center bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
            Technical Skills
          </h2>
          <div className="grid md:grid-cols-2 gap-8">
            {skills.map((skill, index) => (
              <div key={skill.name} className="group" style={{ animationDelay: `${index * 100}ms` }}>
                <div className="flex justify-between mb-2">
                  <span className="text-lg font-semibold text-foreground">{skill.name}</span>
                  <span className="text-accent font-mono">{skill.level}%</span>
                </div>
                <div className="h-3 bg-muted rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-gradient-to-r from-primary to-accent rounded-full transition-all duration-1000 ease-out group-hover:shadow-[var(--glow-primary)]"
                    style={{ width: `${skill.level}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section className="relative z-10 py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold mb-12 text-center bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
            Featured Projects
          </h2>
          <div className="grid md:grid-cols-2 gap-8">
            {projects.map((project, index) => (
              <Card 
                key={project.title}
                className="p-6 bg-card border-primary/20 hover:border-primary/50 transition-all duration-300 hover:shadow-[var(--glow-primary)] hover:scale-105 group"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <h3 className="text-2xl font-bold mb-3 text-foreground group-hover:text-primary transition-colors">
                  {project.title}
                </h3>
                <p className="text-muted-foreground mb-4 leading-relaxed">
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tech.map((tech) => (
                    <Badge key={tech} variant="outline" className="border-accent/50 text-accent hover:bg-accent/10">
                      {tech}
                    </Badge>
                  ))}
                </div>
                <Button 
                  variant="outline" 
                  size="sm"
                  className="border-primary/50 text-foreground hover:bg-primary/10 hover:border-primary group-hover:shadow-[var(--glow-cyan)]"
                  asChild
                >
                  <a href={project.github} target="_blank" rel="noopener noreferrer">
                    <Github className="mr-2 h-4 w-4" />
                    View Code
                    <ExternalLink className="ml-2 h-4 w-4" />
                  </a>
                </Button>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Certifications Section */}
      <section className="relative z-10 py-20 px-4 bg-muted/30">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold mb-12 text-center bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
            Achievements & Certifications
          </h2>
          <div className="grid md:grid-cols-3 gap-6">
            {certifications.map((cert, index) => (
              <Card 
                key={cert}
                className="p-6 bg-card border-accent/20 hover:border-accent/50 transition-all duration-300 hover:shadow-[var(--glow-cyan)] hover:scale-105 flex items-start gap-4 group"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <Award className="h-8 w-8 text-accent flex-shrink-0 group-hover:scale-110 transition-transform" />
                <p className="text-foreground leading-relaxed">{cert}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="relative z-10 py-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-8 bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
            Let's Connect
          </h2>
          <p className="text-xl text-muted-foreground mb-10 leading-relaxed">
            Interested in collaborating or have an opportunity? Let's build something amazing together.
          </p>
          
          <div className="flex gap-6 justify-center flex-wrap">
            <Button 
              size="lg"
              className="bg-gradient-to-r from-primary to-accent text-primary-foreground hover:shadow-[var(--glow-strong)] transition-all duration-300 hover:scale-110"
              asChild
            >
              <a href="mailto:rishi@example.com">
                <Mail className="mr-2 h-5 w-5" />
                Email Me
              </a>
            </Button>
            
            <Button 
              size="lg"
              variant="outline"
              className="border-primary/50 text-foreground hover:bg-primary/10 hover:border-primary hover:shadow-[var(--glow-primary)] transition-all duration-300 hover:scale-110"
              asChild
            >
              <a href="https://www.linkedin.com/in/kaival-patel-358bb6299/" target="_blank" rel="noopener noreferrer">
                <Linkedin className="mr-2 h-5 w-5" />
                LinkedIn
              </a>
            </Button>
            
            <Button 
              size="lg"
              variant="outline"
              className="border-accent/50 text-foreground hover:bg-accent/10 hover:border-accent hover:shadow-[var(--glow-cyan)] transition-all duration-300 hover:scale-110"
              asChild
            >
              <a href="https://github.com/KaivalPatel1051" target="_blank" rel="noopener noreferrer">
                <Github className="mr-2 h-5 w-5" />
                GitHub
              </a>
            </Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative z-10 py-8 px-4 border-t border-primary/20">
        <div className="max-w-6xl mx-auto text-center">
          <p className="text-muted-foreground">
            © 2025 Kaival Patel. Built with passion and precision.
          </p>
          <p className="text-sm text-muted-foreground mt-2">
            Computer Engineering Student | PDEU Gandhinagar
          </p>
        </div>
      </footer>
    </div>
  );
};

export default Index;
