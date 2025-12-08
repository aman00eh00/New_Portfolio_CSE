import { motion } from "framer-motion";
import { Calendar, Building2 } from "lucide-react";

export default function Experience() {
  return (
    <section id="experience" className="py-24 relative overflow-hidden">
      <div className="absolute top-0 right-0 w-1/3 h-1/3 bg-primary/5 rounded-full blur-[100px]" />
      
      <div className="container mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold font-heading mb-4">
            Professional <span className="text-primary">Experience</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            My journey in the tech industry, focusing on security and development.
          </p>
        </motion.div>

        <div className="max-w-3xl mx-auto">
          {/* Timeline Item */}
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative pl-8 border-l-2 border-primary/30 pb-12 last:pb-0"
          >
            <div className="absolute top-0 left-[-9px] w-4 h-4 rounded-full bg-primary shadow-[0_0_10px_theme(colors.primary.DEFAULT)]" />
            
            <div className="bg-card/30 border border-white/5 p-6 rounded-lg backdrop-blur-sm hover:border-primary/30 transition-colors">
              <div className="flex flex-wrap justify-between items-start gap-2 mb-4">
                <div>
                  <h3 className="text-xl font-bold text-foreground">CyberSecurity Intern</h3>
                  <div className="flex items-center gap-2 text-primary mt-1">
                    <Building2 className="w-4 h-4" />
                    <span className="font-medium">The Red Users</span>
                  </div>
                </div>
                <div className="flex items-center gap-2 text-xs text-muted-foreground bg-secondary/50 px-3 py-1 rounded-full">
                  <Calendar className="w-3 h-3" />
                  <span>2024 (Remote)</span>
                </div>
              </div>
              
              <ul className="space-y-3 text-muted-foreground text-sm list-disc pl-4">
                <li>Gained hands-on experience in cybersecurity practices and security development methodologies.</li>
                <li><strong className="text-foreground">Compliance Frameworks:</strong> Analyzed security postures against NIST, CIS Controls.</li>
                <li><strong className="text-foreground">Security Operations:</strong> Worked on Vulnerability assessments through the basics of OWASP Top 10.</li>
              </ul>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
