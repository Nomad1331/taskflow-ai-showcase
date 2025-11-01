import { Zap, Users, Target } from "lucide-react";

const Features = () => {
  const features = [
    {
      icon: Zap,
      title: "AI-Powered Automation",
      description:
        "Let AI handle repetitive tasks while you focus on what matters. Smart scheduling, auto-assignments, and predictive analytics.",
    },
    {
      icon: Users,
      title: "Real-Time Collaboration",
      description:
        "Work together seamlessly with live updates, shared workspaces, and instant messaging built right in.",
    },
    {
      icon: Target,
      title: "Goal Tracking",
      description:
        "Set objectives, track progress, and celebrate wins. Visual dashboards keep everyone aligned and motivated.",
    },
  ];

  return (
    <section id="features" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-4xl sm:text-5xl font-bold text-center mb-16 gradient-text">
          Everything You Need
        </h2>

        <div className="grid md:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="glass-card p-8 group hover:scale-105 transition-transform duration-300"
            >
              <div className="bg-gradient-to-r from-purple-500 to-blue-500 w-16 h-16 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                <feature.icon className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-white mb-4">{feature.title}</h3>
              <p className="text-gray-400 leading-relaxed">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
