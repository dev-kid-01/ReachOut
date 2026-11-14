import React, { useState } from 'react';
import { useAccessibility } from '../../context/AccessibilityContext';
import {
  FiType,
  FiX,
  FiSun,
} from 'react-icons/fi';
import { MdAccessibilityNew } from 'react-icons/md';

function PopUp() {
  const [isOpen, setIsOpen] = useState(false);
  const {
    fontSize,
    increaseFontSize,
    decreaseFontSize,
    resetFontSize,
    highContrast,
    toggleHighContrast,
    fontFamily,
    toggleFontFamily,
  } = useAccessibility();

  return (
    <div className="fixed bottom-6 right-6 z-50">
      {/* Expanded Accessibility Control Panel */}
      {isOpen && (
        <div
          className="mb-3 bg-white rounded-2xl shadow-2xl border border-slate-200 p-4 w-72 animate-fade-in text-slate-800"
          role="dialog"
          aria-label="Accessibility quick settings"
        >
          <div className="flex items-center justify-between pb-3 border-b border-slate-100 mb-3">
            <div className="flex items-center space-x-2">
              <MdAccessibilityNew className="w-5 h-5 text-accent-600" />
              <span className="font-extrabold text-xs text-navy-950 uppercase tracking-wider">
                Accessibility Toolbar
              </span>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="p-1 rounded-lg hover:bg-slate-100 text-slate-400 hover:text-slate-600"
              aria-label="Close accessibility panel"
            >
              <FiX className="w-4 h-4" />
            </button>
          </div>

          <div className="space-y-3.5 text-xs">
            {/* Font Size controls */}
            <div>
              <div className="flex justify-between font-bold text-slate-600 mb-1.5">
                <span>Text Sizing</span>
                <span className="text-navy-900 font-extrabold uppercase">{fontSize}</span>
              </div>
              <div className="grid grid-cols-3 gap-1.5 bg-slate-50 p-1 rounded-xl border border-slate-200">
                <button
                  type="button"
                  onClick={decreaseFontSize}
                  className="py-1.5 rounded-lg font-bold bg-white text-slate-700 shadow-xs hover:bg-slate-100"
                  aria-label="Decrease font size"
                >
                  A-
                </button>
                <button
                  type="button"
                  onClick={resetFontSize}
                  className="py-1.5 rounded-lg font-bold bg-white text-slate-700 shadow-xs hover:bg-slate-100"
                  aria-label="Reset font size"
                >
                  Default
                </button>
                <button
                  type="button"
                  onClick={increaseFontSize}
                  className="py-1.5 rounded-lg font-bold bg-white text-slate-700 shadow-xs hover:bg-slate-100"
                  aria-label="Increase font size"
                >
                  A+
                </button>
              </div>
            </div>

            {/* High Contrast */}
            <div>
              <button
                type="button"
                onClick={toggleHighContrast}
                className={`w-full py-2.5 px-3 rounded-xl border flex items-center justify-between font-bold transition ${
                  highContrast
                    ? 'bg-yellow-400 text-black border-yellow-300'
                    : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100'
                }`}
              >
                <span className="flex items-center space-x-2">
                  <FiSun className="w-4 h-4" />
                  <span>High Contrast Mode</span>
                </span>
                <span className="text-[10px] uppercase">{highContrast ? 'ON' : 'OFF'}</span>
              </button>
            </div>

            {/* Reading Font */}
            <div>
              <button
                type="button"
                onClick={toggleFontFamily}
                className="w-full py-2.5 px-3 rounded-xl border border-slate-200 bg-slate-50 hover:bg-slate-100 flex items-center justify-between font-bold text-slate-700 transition"
              >
                <span className="flex items-center space-x-2">
                  <FiType className="w-4 h-4 text-accent-600" />
                  <span>Reading Font</span>
                </span>
                <span className="text-[10px] text-accent-700 uppercase font-extrabold">
                  {fontFamily}
                </span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Floating Trigger Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-14 h-14 rounded-full bg-navy-900 hover:bg-navy-800 text-white shadow-2xl flex items-center justify-center transition-transform hover:scale-105 focus:outline-none focus:ring-4 focus:ring-navy-600/50"
        aria-label="Open accessibility toolbar"
        title="Accessibility Tools (Text size, contrast, reading fonts)"
      >
        <MdAccessibilityNew className="w-7 h-7 text-accent-400" />
      </button>
    </div>
  );
}

export default PopUp;
