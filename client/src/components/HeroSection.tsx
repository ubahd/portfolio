import { Button } from "@/components/ui/button";
import { Github, Mail, Phone, ArrowDown, Linkedin } from "lucide-react";
import heroImage from "@assets/generated_images/Hero_background_tech_pattern_f0aaf8d7.png";
import avatarImage from "@assets/1688672957554_1762999067445.jpg";

export default function HeroSection() {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden pt-24"
      data-testid="section-hero"
    >
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${heroImage})` }}
      />
      <div className="absolute inset-0 bg-gradient-to-br from-background/95 via-background/90 to-background/80" />

      <div className="relative z-10 max-w-5xl mx-auto px-6 lg:px-8 text-center">
        <div className="flex justify-center mb-8">
          <div className="relative group">
            <div className="absolute -inset-1 bg-gradient-to-r from-primary to-accent rounded-full opacity-75 group-hover:opacity-100 blur transition duration-300"></div>
            <img
              src={avatarImage}
              alt="David Ubah"
              className="relative h-32 w-32 md:h-40 md:w-40 object-cover rounded-full border-4 border-primary/50"
              style={{ clipPath: "polygon(30% 0%, 70% 0%, 100% 30%, 100% 70%, 70% 100%, 30% 100%, 0% 70%, 0% 30%)" }}
              data-testid="img-avatar"
            />
          </div>
        </div>

        <h1
          className="text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight mb-6"
          data-testid="text-hero-name"
        >
          David Ubah
        </h1>

        <p
          className="text-xl md:text-2xl lg:text-3xl font-semibold mb-4 text-muted-foreground"
          data-testid="text-hero-title"
        >
          Senior Software Engineer
        </p>

        <p
          className="text-base md:text-lg lg:text-xl max-w-3xl mx-auto mb-8 leading-relaxed text-muted-foreground"
          data-testid="text-hero-description"
        >
          Creating dynamic and scalable web applications using React, Angular, Node.js, and AWS, with a focus on exceptional user experiences.
        </p>

        <div className="flex flex-wrap justify-center gap-3 mb-8">
          <Button
            variant="default"
            size="lg"
            onClick={() => scrollToSection("projects")}
            data-testid="button-view-projects"
          >
            View Projects
          </Button>
          <Button
            variant="outline"
            size="lg"
            onClick={() => {
              const link = document.createElement('a');
              link.href = `${import.meta.env.BASE_URL}David_Ubah_Resume.docx`;
              link.download = 'David_Ubah_Resume.docx';
              document.body.appendChild(link);
              link.click();
              document.body.removeChild(link);
            }}
            className="backdrop-blur-md"
            data-testid="button-download-resume-hero"
          >
            Download Resume
          </Button>
        </div>

        <div className="flex flex-wrap justify-center gap-4 text-sm">
          <a
            href="mailto:ubah.davidt@gmail.com"
            className="flex items-center gap-2 hover-elevate active-elevate-2 px-4 py-2 rounded-md"
            data-testid="link-email"
          >
            <Mail className="h-4 w-4" />
            ubah.davidt@gmail.com
          </a>
          <a
            href="tel:8484671358"
            className="flex items-center gap-2 hover-elevate active-elevate-2 px-4 py-2 rounded-md"
            data-testid="link-phone"
          >
            <Phone className="h-4 w-4" />
            (848) 467-1358
          </a>
          <a
            href="https://github.com/ubahd"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 hover-elevate active-elevate-2 px-4 py-2 rounded-md"
            data-testid="link-github"
          >
            <Github className="h-4 w-4" />
            github.com/ubahd
          </a>
          <a
            href="https://www.linkedin.com/in/david-ubah-12066a10b/"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 hover-elevate active-elevate-2 px-4 py-2 rounded-md"
            data-testid="link-linkedin"
          >
            <Linkedin className="h-4 w-4" />
            linkedin.com/in/david-ubah
          </a>
        </div>

        <button
          onClick={() => scrollToSection("about")}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce"
          data-testid="button-scroll-down"
        >
          <ArrowDown className="h-6 w-6" />
        </button>
      </div>
    </section>
  );
}
