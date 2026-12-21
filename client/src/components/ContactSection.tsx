import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Mail, Phone, Github, Download, Linkedin } from "lucide-react";

export default function ContactSection() {
  return (
    <section
      id="contact"
      className="py-24 bg-card"
      data-testid="section-contact"
    >
      <div className="max-w-4xl mx-auto px-6 lg:px-8 text-center">
        <h2 className="text-3xl md:text-4xl font-semibold mb-6" data-testid="text-contact-heading">
          Let's Work Together
        </h2>
        <p className="text-base md:text-lg text-muted-foreground mb-12 max-w-2xl mx-auto">
          I'm currently available for new opportunities and collaborations. Whether you have a
          project in mind or just want to connect, feel free to reach out.
        </p>

        <Card className="p-8 mb-8 border-primary/20 relative overflow-hidden" data-testid="card-contact-info">
          <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent"></div>
          <div className="relative z-10">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            <a
              href="mailto:ubah.davidt@gmail.com"
              className="flex flex-col items-center gap-3 hover-elevate active-elevate-2 p-4 rounded-md transition-all"
              data-testid="link-contact-email"
            >
              <Mail className="h-8 w-8 text-primary" />
              <div className="text-sm font-medium">Email</div>
              <div className="text-sm text-muted-foreground">ubah.davidt@gmail.com</div>
            </a>
            <a
              href="tel:8484671358"
              className="flex flex-col items-center gap-3 hover-elevate active-elevate-2 p-4 rounded-md transition-all"
              data-testid="link-contact-phone"
            >
              <Phone className="h-8 w-8 text-primary" />
              <div className="text-sm font-medium">Phone</div>
              <div className="text-sm text-muted-foreground">(848) 467-1358</div>
            </a>
            <a
              href="https://github.com/ubahd"
              target="_blank"
              rel="noopener noreferrer"
              className="flex flex-col items-center gap-3 hover-elevate active-elevate-2 p-4 rounded-md transition-all"
              data-testid="link-contact-github"
            >
              <Github className="h-8 w-8 text-primary" />
              <div className="text-sm font-medium">GitHub</div>
              <div className="text-sm text-muted-foreground">github.com/ubahd</div>
            </a>
            <a
              href="https://www.linkedin.com/in/david-ubah-12066a10b/"
              target="_blank"
              rel="noopener noreferrer"
              className="flex flex-col items-center gap-3 hover-elevate active-elevate-2 p-4 rounded-md transition-all"
              data-testid="link-contact-linkedin"
            >
              <Linkedin className="h-8 w-8 text-primary" />
              <div className="text-sm font-medium">LinkedIn</div>
              <div className="text-sm text-muted-foreground">linkedin.com/in/david-ubah</div>
            </a>
          </div>

          <div className="pt-6 border-t">
            <p className="text-sm text-muted-foreground mb-4">
              Currently: <span className="font-semibold text-foreground">Senior Software Engineer at KeyBank</span>
            </p>
            <Button
              variant="default"
              size="lg"
              onClick={() => {
                const link = document.createElement('a');
                link.href = `${import.meta.env.BASE_URL}David_Ubah_Resume.docx`;
                link.download = 'David_Ubah_Resume.docx';
                document.body.appendChild(link);
                link.click();
                document.body.removeChild(link);
              }}
              data-testid="button-download-resume-contact"
            >
              <Download className="h-4 w-4 mr-2" />
              Download Full Resume
            </Button>
          </div>
          </div>
        </Card>
      </div>
    </section>
  );
}
