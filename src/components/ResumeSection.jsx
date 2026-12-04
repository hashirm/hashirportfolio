import { useEffect, useState } from 'react';
import { FileText } from 'lucide-react';
import { CODING_SKILLS, DESIGN_SKILLS, EDUCATION, EXPERIENCE } from '../data/portfolioData';
import { SkillIcon } from './Icons';

function TimelineItem({ title, subtitle, info, from, to }) {
  return (
    <li className="relative ml-[10px] p-[20px] [&:not(:first-child)]:mt-[60px]">
      {/* Accent Vertical Line + Top & Bottom Hollow Circles */}
      <span
        className="absolute -left-[10px] top-0 h-full w-[2px]"
        style={{ backgroundColor: 'var(--accent)' }}
      >
        <span
          className="absolute -left-[4px] -top-[10px] h-[10px] w-[10px] rounded-full border-2 bg-[#2c2d2f]"
          style={{ borderColor: 'var(--accent)' }}
        />
        <span
          className="absolute -left-[4px] top-full h-[10px] w-[10px] rounded-full border-2 bg-[#2c2d2f]"
          style={{ borderColor: 'var(--accent)' }}
        />
      </span>

      {/* Year Labels positioned cleanly to the left of the timeline */}
      <span className="absolute -left-[10px] top-0 h-full">
        {to && (
          <span className="absolute right-[12px] -top-[18px] whitespace-nowrap text-[16px] text-white">
            {to}
          </span>
        )}
        {from && (
          <span className="absolute right-[12px] -bottom-[18px] whitespace-nowrap text-[16px] text-white">
            {from}
          </span>
        )}
      </span>

      {/* Content */}
      <div className="ml-[10px]">
        <h4 className="text-[18px] font-bold uppercase tracking-[0.5px] leading-[26px] text-white">
          {title}
        </h4>
        <h5
          className="mt-[5px] mb-[5px] font-sans text-[12px] font-semibold uppercase tracking-[0.5px]"
          style={{ color: 'var(--accent)' }}
        >
          {subtitle}
        </h5>
        <p className="text-[16px] leading-[1.65] text-[#e1e1e1]">{info}</p>
      </div>
    </li>
  );
}

function SkillBar({ name, value, icon, animated }) {
  return (
    <div className="mb-5">
      <div className="mb-2 flex items-center justify-between">
        <h4 className="flex items-center gap-2 font-sans text-[14px] font-medium uppercase tracking-[0.4px] text-white">
          <span style={{ color: 'var(--accent)' }}>
            <SkillIcon type={icon} className="w-4 h-4" />
          </span>
          {name}
        </h4>
        <span className="text-[13px] font-semibold text-[#e1e1e1]">{value}%</span>
      </div>
      <div className="h-[9px] w-full overflow-hidden rounded-full bg-[#404144]">
        <div
          className="h-full rounded-full transition-all duration-1000 ease-out"
          style={{
            width: animated ? `${value}%` : '0%',
            backgroundColor: 'var(--accent)',
          }}
        />
      </div>
    </div>
  );
}

export default function ResumeSection() {
  const [animated, setAnimated] = useState(false);

  useEffect(() => {
    const id = requestAnimationFrame(() => setAnimated(true));
    return () => cancelAnimationFrame(id);
  }, []);

  return (
    <section className="h-full w-full overflow-y-auto bg-[#2c2d2f] custom-scroll">
      <div className="mx-auto max-w-[1040px] px-6 sm:px-10 py-12">
        {/* Page Heading */}
        <div className="mb-12 flex items-center justify-between border-b border-dashed border-white/20 pb-3">
          <h2 className="text-[32px] sm:text-[36px] font-bold tracking-[1.5px]" style={{ color: 'var(--accent)' }}>
            My Resume.
          </h2>
          <FileText className="w-9 h-9" style={{ color: 'var(--accent)' }} strokeWidth={1.5} />
        </div>

        {/* Experience & Education */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
          <div>
            <div className="mb-10 text-center">
              <h3 className="watson-subheading">Experience</h3>
            </div>
            <ul className="my-5 mb-12 pl-[50px]">
              {EXPERIENCE.map((item) => (
                <TimelineItem
                  key={item.role + item.from}
                  title={item.role}
                  subtitle={item.company}
                  info={item.info}
                  from={item.from}
                  to={item.to}
                />
              ))}
            </ul>
          </div>

          <div>
            <div className="mb-10 text-center">
              <h3 className="watson-subheading">Education</h3>
            </div>
            <ul className="my-5 mb-12 pl-[50px]">
              {EDUCATION.map((item) => (
                <TimelineItem
                  key={item.degree}
                  title={item.degree}
                  subtitle={item.school}
                  info={item.info}
                  from={item.from}
                  to={item.to}
                />
              ))}
            </ul>
          </div>
        </div>

        {/* Coding & Design Skills */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 pb-6">
          <div>
            <div className="mb-9 text-center">
              <h3 className="watson-subheading">Coding Skills</h3>
            </div>
            {CODING_SKILLS.map((skill) => (
              <SkillBar key={skill.name} {...skill} animated={animated} />
            ))}
          </div>

          <div>
            <div className="mb-9 text-center">
              <h3 className="watson-subheading">Design Skills</h3>
            </div>
            {DESIGN_SKILLS.map((skill) => (
              <SkillBar key={skill.name} {...skill} animated={animated} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
