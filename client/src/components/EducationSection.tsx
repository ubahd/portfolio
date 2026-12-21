import { Card, CardHeader, CardContent } from "@/components/ui/card";
import { GraduationCap, Award } from "lucide-react";
import awsDeveloperBadge from "@assets/aws-certified-developer-associate_1763004650639.png";
import awsArchitectBadge from "@assets/aws-certified-solutions-architect-associate_1763004650640.png";
import awsGenAIBadge from "@assets/aws-certified-generative-ai-developer-professional-_1768929318043.png";

export default function EducationSection() {
  return (
    <section
      id="education"
      className="py-24 bg-background"
      data-testid="section-education"
    >
      <div className="max-w-6xl mx-auto px-6 lg:px-8">
        <h2 className="text-3xl md:text-4xl font-semibold mb-12 text-center" data-testid="text-education-heading">
          Education & Certifications
        </h2>

        <div className="grid md:grid-cols-2 gap-8">
          <Card className="hover-elevate transition-all border-primary/20 relative overflow-hidden group" data-testid="card-certifications">
            <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            <div className="relative z-10">
            <CardHeader>
              <div className="flex items-center gap-3 mb-2">
                <Award className="h-6 w-6 text-primary" />
                <h3 className="text-xl font-semibold">AWS Certifications</h3>
              </div>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="flex items-start gap-4" data-testid="certification-developer">
                <img
                  src={awsDeveloperBadge}
                  alt="AWS Certified Developer"
                  className="h-16 w-16 object-contain"
                />
                <div>
                  <h4 className="font-semibold mb-1">AWS Certified Developer – Associate</h4>
                  <p className="text-sm text-muted-foreground">
                    Amazon Web Services certification demonstrating expertise in developing and
                    maintaining AWS-based applications.
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-4" data-testid="certification-architect">
                <img
                  src={awsArchitectBadge}
                  alt="AWS Solutions Architect"
                  className="h-16 w-16 object-contain"
                />
                <div>
                  <h4 className="font-semibold mb-1">AWS Certified Solutions Architect – Associate</h4>
                  <p className="text-sm text-muted-foreground">
                    Certification validating ability to design distributed systems on AWS with best
                    practices for security, scalability, and cost optimization.
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-4" data-testid="certification-genai">
                <img
                  src={awsGenAIBadge}
                  alt="AWS Certified Generative AI Developer"
                  className="h-16 w-16 object-contain"
                />
                <div>
                  <h4 className="font-semibold mb-1">AWS Certified Generative AI Developer – Professional</h4>
                  <p className="text-sm text-muted-foreground">
                    Early adopter certification demonstrating expertise in building generative AI
                    applications using AWS services, including Amazon Bedrock and foundation models.
                  </p>
                </div>
              </div>
            </CardContent>
            </div>
          </Card>

          <Card className="hover-elevate transition-all border-primary/20 relative overflow-hidden group" data-testid="card-education">
            <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            <div className="relative z-10">
            <CardHeader>
              <div className="flex items-center gap-3 mb-2">
                <GraduationCap className="h-6 w-6 text-primary" />
                <h3 className="text-xl font-semibold">Education</h3>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div>
                  <h4 className="text-lg font-semibold mb-2" data-testid="text-degree">
                    Bachelor of Science in Computer Science/Information System
                  </h4>
                  <div className="text-base font-medium text-primary mb-1" data-testid="text-university">
                    Kean University
                  </div>
                  <div className="text-sm text-muted-foreground mb-2" data-testid="text-location">
                    Union, New Jersey
                  </div>
                  <div className="text-sm text-muted-foreground mb-3" data-testid="text-dates">
                    September 2012 - May 2017
                  </div>
                  <div className="flex gap-2">
                    <span className="px-3 py-1 bg-primary/10 text-primary text-sm rounded-full font-medium">
                      Honors
                    </span>
                    <span className="px-3 py-1 bg-primary/10 text-primary text-sm rounded-full font-medium">
                      Dean's List
                    </span>
                  </div>
                </div>
              </div>
            </CardContent>
            </div>
          </Card>
        </div>

        <Card className="mt-8 hover-elevate transition-all border-primary/20 relative overflow-hidden group" data-testid="card-leadership">
          <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
          <div className="relative z-10">
          <CardHeader>
            <h3 className="text-xl font-semibold">Leadership Experience</h3>
          </CardHeader>
          <CardContent>
            <div className="flex items-start gap-3">
              <Award className="h-5 w-5 text-primary mt-1" />
              <div>
                <h4 className="font-semibold mb-1">Technical Lead at KeyBank</h4>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Responsible for designing and developing the full authorization and authentication
                  process for an existing application, ensuring security best practices and
                  compliance with enterprise standards.
                </p>
              </div>
            </div>
          </CardContent>
          </div>
        </Card>
      </div>
    </section>
  );
}
