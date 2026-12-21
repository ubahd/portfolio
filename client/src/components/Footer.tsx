import { Github, Mail, Phone } from "lucide-react";

export default function Footer() {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <footer className="bg-background border-t py-12" data-testid="footer">
      <div className="max-w-6xl mx-auto px-6 lg:px-8">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          <div>
            <h3 className="text-lg font-semibold mb-4">David Ubah</h3>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Senior Software Engineer building scalable applications with modern web technologies.
            </p>
          </div>

          <div>
            <h4 className="text-sm font-semibold mb-4">Quick Links</h4>
            <nav className="space-y-2">
              {[
                { label: "About", id: "about" },
                { label: "Experience", id: "experience" },
                { label: "Projects", id: "projects" },
                { label: "Skills", id: "skills" },
                { label: "Contact", id: "contact" },
              ].map((link) => (
                <button
                  key={link.id}
                  onClick={() => scrollToSection(link.id)}
                  className="block text-sm text-muted-foreground hover-elevate active-elevate-2 px-2 py-1 rounded-md transition-colors text-left"
                  data-testid={`link-footer-${link.id}`}
                >
                  {link.label}
                </button>
              ))}
            </nav>
          </div>

          <div>
            <h4 className="text-sm font-semibold mb-4">Connect</h4>
            <div className="space-y-3">
              <a
                href="mailto:ubah.davidt@gmail.com"
                className="flex items-center gap-2 text-sm text-muted-foreground hover-elevate active-elevate-2 px-2 py-1 rounded-md transition-colors"
                data-testid="link-footer-email"
              >
                <Mail className="h-4 w-4" />
                ubah.davidt@gmail.com
              </a>
              <a
                href="tel:8484671358"
                className="flex items-center gap-2 text-sm text-muted-foreground hover-elevate active-elevate-2 px-2 py-1 rounded-md transition-colors"
                data-testid="link-footer-phone"
              >
                <Phone className="h-4 w-4" />
                (848) 467-1358
              </a>
              <a
                href="https://github.com/ubahd"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-sm text-muted-foreground hover-elevate active-elevate-2 px-2 py-1 rounded-md transition-colors"
                data-testid="link-footer-github"
              >
                <Github className="h-4 w-4" />
                GitHub Profile
              </a>
            </div>
          </div>
        </div>

        <div className="pt-8 border-t text-center text-sm text-muted-foreground">
          <p>© {new Date().getFullYear()} David Ubah. Built with React, TypeScript, and Tailwind CSS.</p>
        </div>
      </div>
    </footer>
  );
}
