import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

interface FeatureCardProps {
  emoji: string;
  title: string;
  description: string;
  link: string;
}

const FeatureCard = ({ emoji, title, description, link }: FeatureCardProps) => {
  return (
    <div className="group relative bg-gradient-to-br from-card to-accent/20 rounded-3xl p-8 border border-border shadow-card hover:shadow-card-hover transition-all duration-300 hover:-translate-y-1">
      <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-primary/0 to-primary/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
      
      <div className="relative">
        <div className="text-6xl mb-4">{emoji}</div>
        <h3 className="text-2xl font-bold mb-3 text-foreground">{title}</h3>
        <p className="text-muted-foreground mb-6 leading-relaxed">{description}</p>
        
        <Button asChild className="rounded-full group/btn">
          <Link to={link}>
            Try Now
            <ArrowRight className="ml-2 h-4 w-4 group-hover/btn:translate-x-1 transition-transform" />
          </Link>
        </Button>
      </div>
    </div>
  );
};

export default FeatureCard;
