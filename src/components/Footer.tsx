import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer id="site-footer" className="relative w-full bg-obsidian border-t border-bone/10 pt-20 pb-8">
      <div className="max-w-[2400px] mx-auto">
        <div className="grid grid-cols-12 gap-y-12">
          {/* Brand */}
          <div className="col-span-12 px-4 md:col-start-2 md:col-span-4">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-2 h-2 rounded-full bg-ember" style={{ boxShadow: '0 0 8px rgba(232,137,58,0.7)' }} />
              <span className="font-display text-2xl font-extralight text-bone tracking-[0.18em]">TIERRA NEGRA</span>
            </div>
            <p className="text-lg font-extralight text-bone/60 leading-relaxed max-w-sm">
              Single-village mezcal from Santa Catarina Minas, Oaxaca. Five generations. One palenque. No shortcuts.
            </p>
            <div className="mt-6 text-lg uppercase tracking-[0.2em] text-bone/40 font-extralight">
              NOM 070 · CRM 1148
            </div>
          </div>

          {/* Nav */}
          <div className="col-span-6 px-4 md:col-start-7 md:col-span-2">
            <div className="text-lg uppercase tracking-[0.2em] text-copper mb-5 font-extralight">Explorar</div>
            <ul className="space-y-3">
              {[
                { l: 'Herencia', h: '#heritage' },
                { l: 'Proceso', h: '#process' },
                { l: 'Colección', h: '#collection' },
                { l: 'Prensa', h: '#press' },
              ].map((it) => (
                <li key={it.h}>
                  <a href={it.h} className="text-lg font-extralight text-bone/70 hover:text-copper transition-colors">
                    {it.l}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="col-span-6 px-4 md:col-start-9 md:col-span-2">
            <div className="text-lg uppercase tracking-[0.2em] text-copper mb-5 font-extralight">Contacto</div>
            <ul className="space-y-3">
              <li className="text-lg font-extralight text-bone/70">reservar@tierranegra.mx</li>
              <li className="text-lg font-extralight text-bone/70">+52 951 555 0188</li>
              <li className="text-lg font-extralight text-bone/70">Santa Catarina Minas, Oax.</li>
            </ul>
          </div>

          {/* Reserva */}
          <div className="col-span-12 px-4 md:col-start-11 md:col-span-1">
            <a
              href="#visit"
              className="text-lg uppercase tracking-[0.2em] text-bone/80 hover:text-copper transition-colors font-extralight"
            >
              Reservar →
            </a>
          </div>
        </div>

        {/* Slim copyright bar */}
        <div className="grid grid-cols-12 mt-20 pt-6 border-t border-bone/10">
          <div className="col-span-12 px-4 md:col-start-2 md:col-span-10 flex flex-col md:flex-row md:items-center md:justify-between gap-3">
            <div className="text-lg font-extralight text-bone/40">
              © {new Date().getFullYear()} Tierra Negra · Bébalo con respeto. Disfrute con moderación.
            </div>
            <div className="text-lg font-extralight text-bone/40">
              AI vibe coded development by{' '}
              <a href="https://biela.dev/" target="_blank" rel="noopener noreferrer" className="text-bone/60 hover:text-copper transition-colors">
                Biela.dev
              </a>
              , powered by{' '}
              <a href="https://teachmecode.ae/" target="_blank" rel="noopener noreferrer" className="text-bone/60 hover:text-copper transition-colors">
                TeachMeCode® Institute
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
