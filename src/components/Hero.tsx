import { Button } from "@/components/ui/button";
import { Star, Play } from "lucide-react";

const Hero = () => {
  return (
    <section className="pt-32 pb-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto text-center">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 glass-card px-4 py-2 mb-8 animate-fade-in">
          <span className="text-2xl">🚀</span>
          <span className="text-gray-300 text-sm">Trusted by 10,000+ teams worldwide</span>
        </div>

        {/* Headline */}
        <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold mb-6 animate-fade-in">
          <span className="gradient-text">Project Management</span>
          <br />
          <span className="gradient-text">Powered by AI</span>
        </h1>

        {/* Subheading */}
        <p className="text-xl text-gray-400 mb-10 max-w-3xl mx-auto animate-fade-in">
          Transform how your team works with intelligent task automation, real-time
          collaboration, and AI-driven insights.
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12 animate-fade-in">
          <Button className="btn-gradient text-white px-8 py-6 text-lg rounded-xl">
            Start Free Trial
          </Button>
          <Button
            variant="outline"
            className="border-purple-500/50 text-white hover:bg-purple-500/10 px-8 py-6 text-lg rounded-xl"
          >
            <Play className="w-5 h-5 mr-2" />
            Watch Demo
          </Button>
        </div>

        {/* Rating */}
        <div className="flex items-center justify-center gap-2 text-gray-400 animate-fade-in">
          <div className="flex gap-1">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
            ))}
          </div>
          <span className="text-sm">4.9/5 from 2,000+ reviews</span>
        </div>
      </div>
    </section>
  );
};

export default Hero;
