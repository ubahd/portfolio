import { Card } from "@/components/ui/card";
import { Briefcase, Award, Rocket, Users } from "lucide-react";

export default function AboutSection() {
  const stats = [
    { icon: Briefcase, value: "5+", label: "Years Experience" },
    { icon: Users, value: "4", label: "Companies" },
    { icon: Award, value: "2", label: "AWS Certifications" },
    { icon: Rocket, value: "10+", label: "Projects Deployed" },
  ];

  return (
    <section
      id="about"
      className="py-24 bg-background"
      data-testid="section-about"
    >
      <div className="max-w-6xl mx-auto px-6 lg:px-8">
        <h2 className="text-3xl md:text-4xl font-semibold mb-12 text-center" data-testid="text-about-heading">
          About Me
        </h2>

        <div className="grid md:grid-cols-2 gap-12 items-start">
          <div className="space-y-6" data-testid="content-about-bio">
            <p className="text-base md:text-lg leading-relaxed">
              I am a software engineer with over 5 years of experience developing dynamic and scalable
              web applications using React, Angular, Redux, Bootstrap, JavaScript, TypeScript,
              HTML, CSS, and AWS.
            </p>
            <p className="text-base md:text-lg leading-relaxed text-muted-foreground">
              On the server side, I have built and maintained applications with Node.js, Express,
              and related frameworks. I thrive in collaborative, Agile-driven environments and have
              applied DevOps practices extensively, leveraging tools such as AWS CodeBuild, AWS EC2,
              Jenkins, and Git to support continuous integration and deployment.
            </p>
            <p className="text-base md:text-lg leading-relaxed text-muted-foreground">
              Currently serving as a Senior Software Engineer at KeyBank, where I lead and support the design and
              development of an identity verification solution for enterprise applications,
              ensuring WCAG compliance and IT security standards.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-6">
            {stats.map((stat, index) => {
              const Icon = stat.icon;
              return (
                <Card
                  key={index}
                  className="p-6 text-center hover-elevate transition-all relative overflow-hidden group border-primary/20"
                  data-testid={`card-stat-${index}`}
                >
                  <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  <div className="relative z-10">
                    <Icon className="h-8 w-8 mx-auto mb-4 text-primary group-hover:scale-110 transition-transform" />
                    <div className="text-3xl font-bold mb-2 bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent" data-testid={`text-stat-value-${index}`}>
                      {stat.value}
                    </div>
                    <div className="text-sm text-muted-foreground" data-testid={`text-stat-label-${index}`}>
                      {stat.label}
                    </div>
                  </div>
                </Card>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
