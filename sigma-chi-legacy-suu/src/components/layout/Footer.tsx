import { Instagram } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-black text-white flex flex-col items-center justify-between p-4 gap-4 text-center">
      <p className="text-xs font-medium">© Sigma Chi at SUU</p>
      <div className="flex items-center gap-4">
        <a href="https://www.instagram.com/susigmachi/" target="_blank" rel="noopener noreferrer" aria-label="Instagram"><Instagram className="w-6 h-6" /></a>
      </div>
      <p className="text-xs font-medium">By: Jaden Maciel-Shapiro</p>
    </footer>
  );
}


