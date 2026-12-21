import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Calendar } from "lucide-react";

interface Experience {
  company: string;
  position: string;
  location: string;
  period: string;
  achievements: string[];
  technologies: string[];
}

export default function ExperienceSection() {
  const experiences: Experience[] = [
    {
      company: "KeyBank",
      position: "Software Engineer",
      location: "Cleveland, Ohio",
      period: "August 2021 - November 2026",
      achievements: [
        "Develop reusable components and widgets using React.js, Angular, Bootstrap, SASS, and React hooks",
        "Design and develop full authentication and authorization workflows in Transmit Security console",
        "Monitor and manage application activity logs, network events using Kibana and Panorama",
        "Develop enterprise solutions following WCAG and IT50.07 standards",
      ],
      technologies: ["React", "Angular", "TypeScript", "Node.js", "Docker", "Kubernetes", "WCAG"],
    },
    {
      company: "US Tech Solutions",
      position: "Software Engineer",
      location: "Jersey City, NJ",
      period: "March 2021 - August 2021",
      achievements: [
        "Created reusable components with React.js, Angular, Bootstrap, SASS, and React Hooks",
        "Automated code quality checks using ESLint, Jest, and Mocha for continuous integration",
        "Collaborated across functions with data scientists and project managers",
        "Developed according to WCAG and IT50.07 criteria",
      ],
      technologies: ["React", "Angular", "TypeScript", "Docker", "Kibana", "Webpack"],
    },
    {
      company: "College Board",
      position: "Software Engineer (Contract)",
      location: "Reston, Virginia",
      period: "July 2019 - November 2020",
      achievements: [
        "Developed reusable components using React.js, React hooks, Bootstrap, SASS, and Redux",
        "Built RESTful APIs using Node.js and Express.js",
        "Implemented serverless architecture using AWS Lambda, API Gateway and JavaScript",
        "Achieved continuous integration with automated code quality checks",
      ],
      technologies: ["React", "Redux", "Node.js", "AWS Lambda", "PostgreSQL", "Storybook"],
    },
    {
      company: "Revature",
      position: "Software Engineer",
      location: "Reston, Virginia",
      period: "May 2019 - November 2020",
      achievements: [
        "Developed reusable components using React.js, Bootstrap, SASS, and Redux",
        "Built RESTful APIs using Node.js, JavaScript and Express.js",
        "Developed microservices in Java using Spring Boot and Hibernate",
        "Adhered to WCAG standards during development",
      ],
      technologies: ["React", "Redux", "Node.js", "Java", "Spring Boot", "PostgreSQL"],
    },
  ];

  return (
    <section
      id="experience"
      className="py-24 bg-card"
      data-testid="section-experience"
    >
      <div className="max-w-6xl mx-auto px-6 lg:px-8">
        <h2 className="text-3xl md:text-4xl font-semibold mb-12 text-center" data-testid="text-experience-heading">
          Professional Experience
        </h2>

        <div className="relative">
          <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-0.5 bg-border" />

          <div className="space-y-12">
            {experiences.map((exp, index) => (
              <div
                key={index}
                className={`relative flex flex-col md:flex-row gap-8 ${
                  index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
                }`}
                data-testid={`experience-item-${index}`}
              >
                <div className="md:w-1/2" />
                <div className="absolute left-8 md:left-1/2 top-6 w-4 h-4 rounded-full bg-primary border-4 border-background -translate-x-1/2" />
                
                <Card className="md:w-1/2 p-8 hover-elevate transition-all border-primary/20 relative overflow-hidden group" data-testid={`card-experience-${index}`}>
                  <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  <div className="relative z-10">
                  <div className="flex items-start gap-2 mb-4">
                    <Calendar className="h-5 w-5 text-muted-foreground mt-1" />
                    <span className="text-sm text-muted-foreground" data-testid={`text-period-${index}`}>
                      {exp.period}
                    </span>
                  </div>
                  
                    <h3 className="text-xl font-semibold mb-1" data-testid={`text-position-${index}`}>
                      {exp.position}
                    </h3>
                  <div className="text-base font-medium text-primary mb-1" data-testid={`text-company-${index}`}>
                    {exp.company}
                  </div>
                  <div className="text-sm text-muted-foreground mb-4" data-testid={`text-location-${index}`}>
                    {exp.location}
                  </div>

                  <ul className="space-y-2 mb-6">
                    {exp.achievements.map((achievement, i) => (
                      <li
                        key={i}
                        className="text-sm leading-relaxed text-muted-foreground flex gap-2"
                        data-testid={`text-achievement-${index}-${i}`}
                      >
                        <span className="text-primary mt-1.5">•</span>
                        <span>{achievement}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="flex flex-wrap gap-2">
                    {exp.technologies.map((tech, i) => (
                      <Badge key={i} variant="secondary" data-testid={`badge-tech-${index}-${i}`}>
                        {tech}
                      </Badge>
                    ))}
                  </div>
                  </div>
                </Card>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
