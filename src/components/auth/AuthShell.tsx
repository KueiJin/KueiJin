import React, { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';

interface AuthShellProps {
  eyebrow: string;
  title: string;
  description: string;
  children: ReactNode;
  footer?: ReactNode;
}

const AuthShell: React.FC<AuthShellProps> = ({ eyebrow, title, description, children, footer }) => {
  return (
    <div id="auth-shell" className="min-h-screen bg-obsidian text-bone flex flex-col">
      <header className="py-8">
        <div className="max-w-[2400px] mx-auto">
          <div className="grid grid-cols-12">
            <div className="col-span-12 px-4 md:col-start-2 md:col-span-10">
              <Link to="/" className="inline-flex items-center gap-3 group">
                <div
                  className="w-2 h-2 rounded-full bg-ember"
                  style={{ boxShadow: '0 0 8px rgba(232,137,58,0.7)' }}
                />
                <span className="font-display text-xl md:text-2xl font-extralight tracking-[0.18em] text-bone">
                  TIERRA NEGRA
                </span>
              </Link>
            </div>
          </div>
        </div>
      </header>

      <main className="flex-1 flex items-center py-16">
        <div className="w-full max-w-[2400px] mx-auto">
          <div className="grid grid-cols-12">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
              className="col-span-12 px-4 md:col-start-2 md:col-span-10 lg:col-start-4 lg:col-span-6 xl:col-start-5 xl:col-span-4"
            >
              <p className="text-lg uppercase tracking-[0.32em] text-copper font-extralight mb-6">
                {eyebrow}
              </p>
              <h1 className="font-display text-5xl md:text-6xl font-extralight text-bone mb-5 leading-[1.05]">
                {title}
              </h1>
              <p className="text-lg font-extralight text-bone/70 mb-10 leading-relaxed">
                {description}
              </p>

              <div className="border-t border-bone/10 pt-10">{children}</div>

              {footer && <div className="mt-10 text-lg font-extralight text-bone/60">{footer}</div>}
            </motion.div>
          </div>
        </div>
      </main>

      <footer className="py-8">
        <div className="max-w-[2400px] mx-auto">
          <div className="grid grid-cols-12">
            <div className="col-span-12 px-4 md:col-start-2 md:col-span-10">
              <p className="text-lg font-extralight text-bone/40 uppercase tracking-[0.22em]">
                Santa Catarina Minas · Oaxaca
              </p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default AuthShell;
