import React from 'react';
import { Heart } from 'lucide-react';
import { personalInfo } from '../mock';

const Footer = () => {
  return (
    <footer className="bg-gradient-to-br from-[#0a0e27] to-[#1a1b3d] border-t border-slate-700/50 py-8 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="text-center md:text-left">
            <p className="text-slate-400 text-sm">
              © {new Date().getFullYear()} {personalInfo.name}. All rights reserved.
            </p>
          </div>
          
          <div className="flex items-center gap-2 text-slate-400 text-sm">
            <span>Built with</span>
            <Heart className="h-4 w-4 text-red-500 fill-current" />
            <span>using React & Framer Motion</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
