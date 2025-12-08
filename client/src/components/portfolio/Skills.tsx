import { motion } from "framer-motion";
import { Badge } from "@/components/ui/badge";
import { FaJava, FaPython, FaJs, FaLinux, FaDocker, FaAws, FaGitAlt, FaNetworkWired, FaShieldAlt } from "react-icons/fa";
import { SiMysql, SiGnubash } from "react-icons/si";

export default function Skills() {
  const skillCategories = [
    {
      title: "Languages",
      skills: [
        { name: "Java", icon: <FaJava /> },
        { name: "Python", icon: <FaPython /> },
        { name: "JavaScript", icon: <FaJs /> },
        { name: "Bash Scripting", icon: <SiGnubash /> }
      ]
    },
    {
      title: "Technical & Tools",
      skills: [
        { name: "Linux/Unix", icon: <FaLinux /> },
        { name: "Docker", icon: <FaDocker /> },
        { name: "Git & GitHub", icon: <FaGitAlt /> },
        { name: "Networking", icon: <FaNetworkWired /> },
        { name: "MySQL", icon: <SiMysql /> }
      ]
    },
    {
      title: "Certifications",
      skills: [
        { name: "AWS Cloud Fundamentals", icon: <FaAws /> },
        { name: "Java FullStack (Wipro)", icon: <FaJava /> },
        { name: "Oracle DBMS", icon: <SiMysql /> },
        { name: "Zscaler Zero Trust (ZTCA)", icon: <FaShieldAlt /> }
      ]
    }
  ];

  return (
    <section id="skills" className="py-24 relative">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold font-heading mb-4">
            Technical <span className="text-primary">Arsenal</span>
          </h2>
          <p className="text-muted-foreground">
            Tools, languages, and technologies I work with.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {skillCategories.map((category, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="bg-card/30 border border-white/5 rounded-xl p-6 backdrop-blur-sm"
            >
              <h3 className="text-xl font-bold mb-6 text-center border-b border-white/5 pb-4">
                {category.title}
              </h3>
              <div className="flex flex-wrap gap-3 justify-center">
                {category.skills.map((skill, sIdx) => (
                  <div 
                    key={sIdx}
                    className="flex items-center gap-2 bg-secondary/50 hover:bg-primary/20 hover:text-primary transition-colors px-4 py-2 rounded-lg cursor-default border border-transparent hover:border-primary/30"
                  >
                    <span className="text-lg">{skill.icon}</span>
                    <span className="text-sm font-medium">{skill.name}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
