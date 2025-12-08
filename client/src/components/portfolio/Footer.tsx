import { Github, Linkedin, Twitter } from "lucide-react";

export default function Footer() {
  return (
    <footer className="py-8 border-t border-white/5 bg-background text-center">
      <div className="container mx-auto px-6">
        <div className="flex justify-center gap-6 mb-6">
          <a href="#" className="text-muted-foreground hover:text-primary transition-colors"><Github className="w-5 h-5" /></a>
          <a href="#" className="text-muted-foreground hover:text-primary transition-colors"><Linkedin className="w-5 h-5" /></a>
          <a href="#" className="text-muted-foreground hover:text-primary transition-colors"><Twitter className="w-5 h-5" /></a>
        </div>
        <p className="text-muted-foreground text-sm">
          © {new Date().getFullYear()} Aman Kumar Sharma. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
