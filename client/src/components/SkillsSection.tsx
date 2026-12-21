import { Card, CardHeader, CardContent } from "@/components/ui/card";
import { Code, Server, Cloud, Wrench } from "lucide-react";

interface SkillCategory {
  title: string;
  icon: typeof Code;
  skills: string[];
}

export default function SkillsSection() {
  const skillCategories: SkillCategory[] = [
    {
      title: "Frontend",
      icon: Code,
      skills: [
        "React.js",
        "Angular",
        "TypeScript",
        "JavaScript",
        "HTML5 / CSS3",
        "SASS",
        "Redux",
        "Bootstrap",
        "Tailwind CSS",
        "React Hooks",
        "WCAG/Accessibility",
      ],
    },
    {
      title: "Backend",
      icon: Server,
      skills: [
        "Node.js",
        "Express.js",
        "Java",
        "Spring Boot",
        "Hibernate",
        "PostgreSQL",
        "Oracle SQL",
        "RESTful APIs",
        "GraphQL",
        "Microservices",
      ],
    },
    {
      title: "AWS / Cloud",
      icon: Cloud,
      skills: [
        "AWS Lambda",
        "AWS EC2",
        "AWS S3",
        "AWS RDS",
        "API Gateway",
        "CloudWatch",
        "DynamoDB",
        "ECS/EKS",
        "CloudFront",
        "ElastiCache",
      ],
    },
    {
      title: "DevOps & Tools",
      icon: Wrench,
      skills: [
        "Docker",
        "Kubernetes",
        "Git",
        "Bitbucket",
        "Jenkins",
        "AWS CodePipeline",
        "Webpack",
        "Jest",
        "Mocha",
        "ESLint",
        "Jira",
      ],
    },
  ];

  return (
    <section
      id="skills"
      className="py-24 bg-card"
      data-testid="section-skills"
    >
      <div className="max-w-6xl mx-auto px-6 lg:px-8">
        <h2 className="text-3xl md:text-4xl font-semibold mb-12 text-center" data-testid="text-skills-heading">
          Technical Skills
        </h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {skillCategories.map((category, index) => {
            const Icon = category.icon;
            return (
              <Card
                key={index}
                className="hover-elevate transition-all border-primary/20 relative overflow-hidden group"
                data-testid={`card-skill-category-${index}`}
              >
                <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                <div className="relative z-10">
                <CardHeader>
                  <div className="flex items-center gap-3 mb-2">
                    <Icon className="h-6 w-6 text-primary" />
                    <h3 className="text-lg font-semibold" data-testid={`text-skill-category-${index}`}>
                      {category.title}
                    </h3>
                  </div>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2">
                    {category.skills.map((skill, i) => (
                      <li
                        key={i}
                        className="text-sm text-muted-foreground flex gap-2"
                        data-testid={`text-skill-${index}-${i}`}
                      >
                        <span className="text-primary">•</span>
                        <span>{skill}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
                </div>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
