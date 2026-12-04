import { Briefcase, FileText, Home, Mail, Menu, User, X } from 'lucide-react';
import { InstagramIcon, LinkedInIcon, SkypeIcon, WhatsAppIcon } from './Icons';

const NAV_ITEMS = [
  { id: 'home', label: 'Home', icon: Home },
  { id: 'about', label: 'About Me', icon: User },
  { id: 'resume', label: 'Resume', icon: FileText },
  { id: 'portfolio', label: 'Portfolio', icon: Briefcase },
  { id: 'contact', label: 'Contact', icon: Mail },
];

export default function Sidebar({ activeSection, onSelect, mobileOpen, setMobileOpen }) {
  const handleNav = (id) => {
    onSelect(id);
    setMobileOpen(false);
  };

  return (
    <>
      {/* Mobile Header Bar */}
      <div className="fixed top-0 left-0 right-0 z-40 flex h-[50px] items-center justify-center bg-[#17181B] border-b border-[#202226] md:hidden">
        <h2 className="text-[22px] font-bold tracking-wider uppercase text-white">
          M. HASHIR
        </h2>
        <button
          type="button"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle navigation menu"
          className="absolute right-0 top-0 flex h-[50px] w-[50px] items-center justify-center border-l border-[#3b3c43] text-white cursor-pointer"
        >
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile Backdrop */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/60 md:hidden"
          onClick={() => setMobileOpen(false)}
        />
      )}

      {/* Main Sidebar */}
      <aside
        className={`fixed top-0 left-0 z-50 flex h-full w-[200px] flex-col justify-between bg-[#17181B] border-r border-[#202226] text-center transition-transform duration-300 ease-in-out overflow-y-auto custom-scroll ${
          mobileOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'
        }`}
      >
        <div>
          {/* Profile Photo & Name Banner */}
          <div className="relative w-full overflow-hidden">
            <img
              src="./img/profile.jpg"
              alt="Muhammad Hashir"
              width="400"
              height="369"
              className="block w-full h-auto object-cover"
            />
            <div
              className="absolute bottom-0 left-0 right-0 py-2.5 text-center"
              style={{ backgroundColor: 'color-mix(in srgb, var(--accent) 82%, transparent)' }}
            >
              <h2 className="text-[16px] font-bold tracking-[0.5px] uppercase text-white drop-shadow-sm">
                MUHAMMAD HASHIR
              </h2>
            </div>
          </div>

          {/* Navigation Menu */}
          <nav className="mt-1">
            <ul>
              {NAV_ITEMS.map(({ id, label, icon: Icon }) => {
                const active = activeSection === id;
                return (
                  <li key={id} className="border-b border-[#202226]">
                    <button
                      type="button"
                      onClick={() => handleNav(id)}
                      className={`group flex w-full items-center gap-3 px-7 py-3.5 text-left text-[12px] tracking-[1.2px] uppercase transition-colors cursor-pointer ${
                        active
                          ? 'text-white font-medium bg-[#1f2024]'
                          : 'text-[#777777] hover:text-white'
                      }`}
                    >
                      <Icon
                        className={`w-[18px] h-[18px] shrink-0 transition-colors ${
                          active ? 'text-[var(--accent)]' : 'text-[#777777] group-hover:text-white'
                        }`}
                      />
                      <span>{label}</span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </nav>
        </div>

        {/* Footer Social Links & Copyright */}
        <div className="px-4 py-6">
          <ul className="flex items-center justify-center gap-3.5 mb-3">
            <li>
              <a
                href="skype:muhammad.hashir83"
                target="_blank"
                rel="noreferrer"
                aria-label="Skype"
                className="text-[#777777] hover:text-[var(--accent)] transition-colors"
              >
                <SkypeIcon className="w-[17px] h-[17px]" />
              </a>
            </li>
            <li>
              <a
                href="https://wa.me/00923369868965"
                target="_blank"
                rel="noreferrer"
                aria-label="WhatsApp"
                className="text-[#777777] hover:text-[var(--accent)] transition-colors"
              >
                <WhatsAppIcon className="w-[17px] h-[17px]" />
              </a>
            </li>
            <li>
              <a
                href="https://www.linkedin.com/in/m-hashir"
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
                className="text-[#777777] hover:text-[var(--accent)] transition-colors"
              >
                <LinkedInIcon className="w-[17px] h-[17px]" />
              </a>
            </li>
            <li>
              <a
                href="https://instagram.com/m_hashir_12?igshid=NTc4MTIwNjQ2YQ=="
                target="_blank"
                rel="noreferrer"
                aria-label="Instagram"
                className="text-[#777777] hover:text-[var(--accent)] transition-colors"
              >
                <InstagramIcon className="w-[17px] h-[17px]" />
              </a>
            </li>
          </ul>
          <p className="text-[11px] leading-relaxed text-[#777777]">
            &copy; {new Date().getFullYear()} Muhammad Hashir
            <br />
            All Rights Reserved.
          </p>
        </div>
      </aside>
    </>
  );
}
