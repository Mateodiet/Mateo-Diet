import { Link } from "wouter";
import { ArrowUp, Github, Linkedin, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { Profile } from "@shared/schema";

interface FooterProps {
  profile: Profile | null;
}

export function Footer({ profile }: FooterProps) {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="border-t border-border bg-card/50" data-testid="footer">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex flex-col items-center md:items-start gap-2">
            <p className="text-sm text-muted-foreground">
              © {new Date().getFullYear()} {profile?.firstName} {profile?.lastName}. Tous droits réservés.
            </p>
            <p className="text-xs text-muted-foreground">
              Portfolio réalisé dans le cadre de ma formation Expert en Ingénierie Logicielle
            </p>
          </div>

          <div className="flex items-center gap-4">
            {profile?.github && (
              <a
                href={profile.github}
                target="_blank"
                rel="noopener noreferrer"
                data-testid="link-footer-github"
              >
                <Button variant="ghost" size="icon">
                  <Github className="h-5 w-5" />
                </Button>
              </a>
            )}
            {profile?.linkedin && (
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                data-testid="link-footer-linkedin"
              >
                <Button variant="ghost" size="icon">
                  <Linkedin className="h-5 w-5" />
                </Button>
              </a>
            )}
            <Link href="/contact">
              <Button variant="ghost" size="icon" data-testid="link-footer-contact">
                <Mail className="h-5 w-5" />
              </Button>
            </Link>
            <Button
              variant="outline"
              size="icon"
              onClick={scrollToTop}
              data-testid="button-scroll-top"
            >
              <ArrowUp className="h-5 w-5" />
            </Button>
          </div>
        </div>
      </div>
    </footer>
  );
}
