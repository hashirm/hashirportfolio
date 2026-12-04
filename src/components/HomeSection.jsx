import { useEffect, useState } from 'react';
import { ROLES } from '../data/portfolioData';

export default function HomeSection() {
  const [roleIndex, setRoleIndex] = useState(0);
  const [displayed, setDisplayed] = useState(ROLES[0]);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const currentRole = ROLES[roleIndex];
    let timeout;

    if (!isDeleting && displayed === currentRole) {
      timeout = setTimeout(() => setIsDeleting(true), 1300);
    } else if (isDeleting && displayed === '') {
      setIsDeleting(false);
      setRoleIndex((prev) => (prev + 1) % ROLES.length);
    } else {
      const nextText = isDeleting
        ? currentRole.slice(0, displayed.length - 1)
        : currentRole.slice(0, displayed.length + 1);
      timeout = setTimeout(() => setDisplayed(nextText), isDeleting ? 18 : 32);
    }

    return () => clearTimeout(timeout);
  }, [displayed, isDeleting, roleIndex]);

  return (
    <section
      className="relative flex h-full w-full items-center justify-center bg-cover bg-center bg-no-repeat"
      style={{ backgroundImage: "url('./img/home-bg.jpg')" }}
    >
      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-[#181818]/55" />

      {/* Center Content */}
      <div className="relative z-10 px-6 text-center">
        <h1 className="mb-5 text-[40px] sm:text-[56px] md:text-[64px] font-medium tracking-[2px] uppercase text-white leading-tight">
          MUHAMMAD{' '}
          <span className="font-black" style={{ color: 'var(--accent)' }}>
            HASHIR
          </span>
        </h1>

        <p className="text-[20px] sm:text-[26px] md:text-[28px] font-light text-white">
          <span>I am a </span>
          <span
            className="inline-block font-semibold border-b-2 pb-0.5 min-w-[2px]"
            style={{ borderColor: 'var(--accent)' }}
          >
            {displayed}
            <span className="ml-0.5 inline-block w-[2px] h-[1em] align-middle bg-white animate-pulse" />
          </span>
        </p>
      </div>
    </section>
  );
}
