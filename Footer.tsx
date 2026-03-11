import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { GraduationCap, Mail, Instagram, ExternalLink, Heart } from 'lucide-react';
import { siteSettings } from '@/data/enpData';

export function Footer() {
  return (
    <footer className="relative border-t border-white/10 bg-navy-dark">
      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-12">
          {/* Brand */}
          <div className="lg:col-span-2">
            <Link to="/" className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 rounded-xl bg-primary/20 flex items-center justify-center border border-primary/30">
                <GraduationCap className="w-7 h-7 text-primary" />
              </div>
              <div>
                <span className="font-serif text-lg font-semibold text-white tracking-wide">
                  {siteSettings.shortName}
                </span>
                <span className="block text-xs text-muted-foreground uppercase tracking-wider">
                  National Polytechnic School
                </span>
              </div>
            </Link>
            <p className="text-muted-foreground text-sm leading-relaxed max-w-md mb-6">
              The National Polytechnic School of Algiers has been shaping Algeria's finest engineers 
              for nearly a century. Excellence in education, research, and innovation.
            </p>
            <div className="flex items-center gap-4">
              <a
                href={`mailto:${siteSettings.email}`}
                className="flex items-center gap-2 text-sm text-muted-foreground hover:text-white transition-colors"
              >
                <Mail className="w-4 h-4" />
                <span>Email</span>
              </a>
              <a
                href={siteSettings.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-sm text-muted-foreground hover:text-white transition-colors"
              >
                <Instagram className="w-4 h-4" />
                <span>Instagram</span>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-serif text-sm font-semibold text-white uppercase tracking-wider mb-4">
              Quick Links
            </h3>
            <ul className="space-y-3">
              <li>
                <Link
                  to="/"
                  className="text-sm text-muted-foreground hover:text-white transition-colors"
                >
                  Home
                </Link>
              </li>
              <li>
                <Link
                  to="/resources"
                  className="text-sm text-muted-foreground hover:text-white transition-colors"
                >
                  1CPST Resources
                </Link>
              </li>
              <li>
                <Link
                  to="/success-guide"
                  className="text-sm text-muted-foreground hover:text-white transition-colors"
                >
                  Success Guide
                </Link>
              </li>
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h3 className="font-serif text-sm font-semibold text-white uppercase tracking-wider mb-4">
              Resources
            </h3>
            <ul className="space-y-3">
              <li>
                <a
                  href="https://drive.google.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-muted-foreground hover:text-white transition-colors inline-flex items-center gap-1"
                >
                  Google Drive
                  <ExternalLink className="w-3 h-3" />
                </a>
              </li>
              <li>
                <a
                  href="https://discord.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-muted-foreground hover:text-white transition-colors inline-flex items-center gap-1"
                >
                  Discord Community
                  <ExternalLink className="w-3 h-3" />
                </a>
              </li>
              <li>
                <a
                  href="https://youtube.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-muted-foreground hover:text-white transition-colors inline-flex items-center gap-1"
                >
                  YouTube Channels
                  <ExternalLink className="w-3 h-3" />
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-xs text-muted-foreground text-center sm:text-left">
              Built by {siteSettings.author} |{' '}
              <a
                href={`mailto:${siteSettings.email}`}
                className="hover:text-white transition-colors"
              >
                {siteSettings.email}
              </a>
            </p>
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="text-xs text-muted-foreground/60 italic flex items-center gap-1"
            >
              Built for ENP students who want more than survival
              <Heart className="w-3 h-3 text-primary/60" />
            </motion.p>
          </div>
        </div>
      </div>
    </footer>
  );
}
