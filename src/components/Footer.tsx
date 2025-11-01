import { Zap } from "lucide-react";

const Footer = () => {
  return (
    <footer className="py-12 px-4 sm:px-6 lg:px-8 border-t border-purple-500/20">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col items-center gap-6">
          {/* Logo and Tagline */}
          <div className="flex flex-col items-center gap-2">
            <div className="flex items-center gap-2">
              <div className="bg-gradient-to-r from-purple-500 to-blue-500 p-2 rounded-lg">
                <Zap className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-bold text-white">TaskFlow AI</span>
            </div>
            <p className="text-gray-400 text-sm">Transform your workflow with AI</p>
          </div>

          {/* Copyright */}
          <p className="text-gray-400 text-sm text-center">
            © 2025 TaskFlow AI. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
