import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { GraduationCap, Briefcase } from "lucide-react";
import profilePic from "@assets/6174436678722849887-fotor-bg-remover-2025120812540_1765175777911.png";

export default function About() {
  return (
    <section id="about" className="py-24 bg-background/50">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="grid lg:grid-cols-2 gap-12 items-center"
        >
          {/* Left Column: Image */}
          <div className="relative group">
            <div className="absolute -inset-1 bg-gradient-to-r from-primary to-purple-600 rounded-2xl blur opacity-25 group-hover:opacity-75 transition duration-1000 group-hover:duration-200" />
            <div className="relative aspect-[3/4] w-full max-w-md mx-auto rounded-2xl overflow-hidden border border-white/10 bg-card">
              <img 
                src={profilePic} 
                alt="Aman Kumar Sharma" 
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent opacity-60" />
            </div>
          </div>

          {/* Right Column: Content */}
          <div className="space-y-8">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold font-heading mb-6">
                About <span className="text-primary">Me</span>
              </h2>
              <div className="prose prose-invert text-muted-foreground">
                <p className="mb-4 text-lg">
                  I am a career-driven B.Tech student passionate about Software Engineering and Security Development.
                  I thrive on solving complex problems and building systems that are not only functional but also secure and efficient.
                </p>
                <p>
                  Currently seeking a role as a Cloud Administrative Engineer to apply my technical skills in Java, Python, and Cloud technologies.
                  I believe in continuous learning and leveraging innovative solutions to drive professional growth.
                </p>
              </div>

              <div className="mt-8 grid grid-cols-2 gap-4">
                <StatsCard number="8.2" label="CGPA" />
                <StatsCard number="4+" label="Certifications" />
              </div>
            </div>

            <div className="space-y-6">
              <h3 className="text-xl font-bold font-heading mb-4 flex items-center gap-2">
                <GraduationCap className="text-primary" /> Education
              </h3>
              <Card className="bg-card/50 border-white/5 backdrop-blur-sm">
                <CardContent className="p-6">
                  <div className="flex justify-between items-start mb-2">
                    <div>
                      <h4 className="text-lg font-bold text-foreground">B.Tech in Computer Science</h4>
                      <p className="text-primary text-sm">Galgotias University</p>
                    </div>
                    <Badge variant="outline" className="text-xs">2022 - Present</Badge>
                  </div>
                  <p className="text-sm text-muted-foreground">Greater Noida • CGPA: 8.2/10.0</p>
                </CardContent>
              </Card>

              <Card className="bg-card/50 border-white/5 backdrop-blur-sm">
                <CardContent className="p-6">
                  <div className="flex justify-between items-start mb-2">
                    <div>
                      <h4 className="text-lg font-bold text-foreground">Senior Secondary (Class 12th)</h4>
                      <p className="text-primary text-sm">Rajkiya Sarvodaya Bal Vidyalaya</p>
                    </div>
                    <Badge variant="outline" className="text-xs">2019 - 2021</Badge>
                  </div>
                  <p className="text-sm text-muted-foreground">Science Stream • 77%</p>
                </CardContent>
              </Card>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function StatsCard({ number, label }: { number: string; label: string }) {
  return (
    <div className="p-4 rounded-lg bg-primary/5 border border-primary/10 text-center">
      <div className="text-3xl font-bold text-primary font-heading">{number}</div>
      <div className="text-sm text-muted-foreground">{label}</div>
    </div>
  );
}
