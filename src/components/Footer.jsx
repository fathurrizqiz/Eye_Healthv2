import React from 'react';

export default function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-400 py-8 text-center">
      <div className="container mx-auto px-6">
        <p>© {new Date().getFullYear()} eyeHealth V2. All rights reserved.</p>
        <p className="text-sm mt-2">Powered by CNN & LLM.</p>
      </div>
    </footer>
  );
}