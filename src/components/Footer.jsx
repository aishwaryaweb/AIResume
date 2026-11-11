import { Link } from "react-router-dom";
import { FileText, Send, Globe, MessageCircle } from "lucide-react";

export default function Footer() {
  return (
    <footer className="border-t border-gray-100 bg-gray-50">
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center justify-between gap-6 md:flex-row">
          <div className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-brand-600 text-white">
              <FileText size={18} />
            </div>
            <span className="text-base font-bold text-gray-900">
              Resume<span className="gradient-text">AI</span>
            </span>
          </div>

          <div className="flex items-center gap-6 text-sm text-gray-500">
            <Link to="/" className="hover:text-brand-700">Home</Link>
            <Link to="/login" className="hover:text-brand-700">Login</Link>
            <Link to="/signup" className="hover:text-brand-700">Sign Up</Link>
            <a href="#" className="hover:text-brand-700">Privacy</a>
            <a href="#" className="hover:text-brand-700">Terms</a>
          </div>

          <div className="flex items-center gap-3">
            <a href="#" className="flex h-9 w-9 items-center justify-center rounded-lg bg-white text-gray-500 shadow-sm transition-colors hover:bg-brand-50 hover:text-brand-700">
              <Send size={18} />
            </a>
            <a href="#" className="flex h-9 w-9 items-center justify-center rounded-lg bg-white text-gray-500 shadow-sm transition-colors hover:bg-brand-50 hover:text-brand-700">
              <Globe size={18} />
            </a>
            <a href="#" className="flex h-9 w-9 items-center justify-center rounded-lg bg-white text-gray-500 shadow-sm transition-colors hover:bg-brand-50 hover:text-brand-700">
              <MessageCircle size={18} />
            </a>
          </div>
        </div>
        <p className="mt-8 text-center text-sm text-gray-400">
          © 2026 ResumeAI. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
