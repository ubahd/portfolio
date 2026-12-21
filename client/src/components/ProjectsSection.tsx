import { Card, CardHeader, CardContent, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ExternalLink, Github } from "lucide-react";
import satScoresImg from "@assets/generated_images/College_Board_SAT_Scores_app_71181e97.png";
import keyBankImg from "@assets/generated_images/Mobile_and_laptop_infographic_illustration_89da8708.png";
import githubPortfolioImg from "@assets/generated_images/GitHub_portfolio_profile_page_6a5857d3.png";

interface Project {
  title: string;
  description: string;
  image: string;
  technologies: string[];
  liveUrl?: string;
  githubUrl?: string;
}

export default function ProjectsSection() {
  const projects: Project[] = [
    {
      title: "Send SAT Scores",
      description:
        "Public-facing application for College Board enabling students to send SAT scores to universities. Built with React, Node.js, and AWS serverless architecture for scalability and reliability.",
      image: satScoresImg,
      technologies: ["React", "Node.js", "AWS Lambda", "PostgreSQL", "Redux"],
      liveUrl: "https://sendsatscores.collegeboard.org/",
    },
    {
      title: "KeyBank Mobile & Web Application",
      description:
        "Enterprise banking platform serving millions of users with secure authentication, real-time transactions, and comprehensive account management. Developed enterprise solutions following WCAG standards.",
      image: keyBankImg,
      technologies: ["React", "Angular", "TypeScript", "Docker", "Kubernetes"],
      liveUrl: "https://www.key.com/personal/index.jsp",
    },
    {
      title: "Personal Projects",
      description:
        "Personal developer portfolio showcasing projects, skills, and professional experience. Built with modern web technologies and responsive design principles.",
      image: githubPortfolioImg,
      technologies: ["React", "TypeScript", "Tailwind CSS", "GitHub Pages"],
      liveUrl: "https://github.com/ubahd",
      githubUrl: "https://github.com/ubahd",
    },
  ];

  return (
    <section
      id="projects"
      className="py-24 bg-background"
      data-testid="section-projects"
    >
      <div className="max-w-6xl mx-auto px-6 lg:px-8">
        <h2 className="text-3xl md:text-4xl font-semibold mb-12 text-center" data-testid="text-projects-heading">
          Featured Projects
        </h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <Card
              key={index}
              className="overflow-hidden hover-elevate transition-all flex flex-col border-primary/20 group"
              data-testid={`card-project-${index}`}
            >
              <div className="aspect-video overflow-hidden relative">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  data-testid={`img-project-${index}`}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-card to-transparent opacity-50"></div>
              </div>
              
              <CardHeader>
                <h3 className="text-xl font-semibold" data-testid={`text-project-title-${index}`}>
                  {project.title}
                </h3>
              </CardHeader>

              <CardContent className="flex-1">
                <p className="text-sm text-muted-foreground mb-4 leading-relaxed" data-testid={`text-project-desc-${index}`}>
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-2">
                  {project.technologies.map((tech, i) => (
                    <Badge key={i} variant="secondary" data-testid={`badge-project-tech-${index}-${i}`}>
                      {tech}
                    </Badge>
                  ))}
                </div>
              </CardContent>

              <CardFooter className="gap-3 flex-wrap">
                {project.liveUrl && (
                  <Button
                    variant="default"
                    size="sm"
                    onClick={() => window.open(project.liveUrl, "_blank")}
                    data-testid={`button-view-live-${index}`}
                  >
                    <ExternalLink className="h-4 w-4 mr-2" />
                    View Live
                  </Button>
                )}
                {project.githubUrl && (
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => window.open(project.githubUrl, "_blank")}
                    data-testid={`button-github-${index}`}
                  >
                    <Github className="h-4 w-4 mr-2" />
                    GitHub
                  </Button>
                )}
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
