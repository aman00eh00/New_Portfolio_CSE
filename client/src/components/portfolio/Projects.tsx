import { motion } from "framer-motion";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { ExternalLink, Github, Layers, Database, Lock } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Projects() {
  const projects = [
    {
      title: "DeleteHunger",
      description: "Non-profit platform aimed at reducing food waste and hunger, aligned with UN's Zero Hunger goal.",
      tags: ["Java", "PHP", "MySQL", "SDLC"],
      icon: <Database className="w-10 h-10 text-primary mb-4" />,
      points: [
        "Developed modules for food collection and redistribution.",
        "Improved system efficiency by 20% through optimization.",
        "Collaborated with NGOs and donors in an Agile environment."
      ],
      link: "#",
      github: "#"
    },
    {
      title: "Real-time Task Management",
      description: "Collaborative task management application (WorkInSync) with real-time updates.",
      tags: ["WebSocket", "REST API", "MySQL", "Auth"],
      icon: <Layers className="w-10 h-10 text-accent mb-4" />,
      points: [
        "Implemented WebSocket connections for live collaboration.",
        "Created RESTful APIs with proper authentication.",
        "Designed secure database connectivity and authorization."
      ],
      link: "#",
      github: "#"
    }
  ];

  return (
    <section id="projects" className="py-24 bg-secondary/20">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold font-heading mb-4">
            Featured <span className="text-primary">Projects</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
             Showcasing practical applications of full-stack development and database management.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
            >
              <Card className="h-full bg-card/40 border-white/5 hover:border-primary/50 transition-all duration-300 backdrop-blur-sm group">
                <CardHeader>
                  <div className="flex justify-between items-start">
                    {project.icon}
                    <div className="flex gap-2">
                      <Button size="icon" variant="ghost" className="rounded-full hover:bg-primary/20 hover:text-primary">
                        <Github className="w-5 h-5" />
                      </Button>
                      <Button size="icon" variant="ghost" className="rounded-full hover:bg-primary/20 hover:text-primary">
                        <ExternalLink className="w-5 h-5" />
                      </Button>
                    </div>
                  </div>
                  <CardTitle className="text-2xl font-bold group-hover:text-primary transition-colors">
                    {project.title}
                  </CardTitle>
                  <CardDescription className="text-base mt-2">
                    {project.description}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2 mb-6 text-sm text-muted-foreground">
                    {project.points.map((point, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-primary shrink-0" />
                        {point}
                      </li>
                    ))}
                  </ul>
                  <div className="flex flex-wrap gap-2 mt-auto">
                    {project.tags.map(tag => (
                      <Badge key={tag} variant="secondary" className="bg-white/5 hover:bg-primary/20 text-xs py-1">
                        {tag}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
