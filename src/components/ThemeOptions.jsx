import { useState } from 'react';
import { Settings } from 'lucide-react';
import { THEME_COLORS } from '../data/portfolioData';

export default function ThemeOptions({ accent, onSelectColor }) {
  const [open, setOpen] = useState(false);

  return (
    <div
      className={`fixed top-[120px] right-0 z-40 flex items-start transition-transform duration-300 ${
        open ? 'translate-x-0' : 'translate-x-[170px]'
      }`}
    >
      <button
        type="button"
        onClick={() => setOpen(!open)}
        aria-label="Toggle theme color options"
        className="flex h-10 w-10 items-center justify-center bg-[#17181B] border border-r-0 border-[#333] text-white shadow-lg cursor-pointer hover:text-[var(--accent)] transition-colors"
      >
        <Settings className={`w-5 h-5 ${open ? 'animate-spin' : ''}`} style={{ animationDuration: '4s' }} />
      </button>

      <div className="w-[170px] bg-[#17181B] border border-[#333] p-4 shadow-xl">
        <h4 className="mb-3 text-center text-[13px] font-semibold uppercase tracking-wider text-white">
          Theme Colors
        </h4>
        <div className="grid grid-cols-3 gap-2.5 justify-items-center">
          {THEME_COLORS.map((color) => (
            <button
              key={color.hex}
              type="button"
              title={color.name}
              aria-label={`Set theme color to ${color.name}`}
              onClick={() => onSelectColor(color)}
              className={`h-7 w-7 rounded-sm transition-transform hover:scale-110 cursor-pointer ${
                accent === color.hex ? 'ring-2 ring-white ring-offset-2 ring-offset-[#17181B]' : ''
              }`}
              style={{ backgroundColor: color.hex }}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
