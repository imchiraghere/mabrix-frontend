import React, { useState, useRef, useEffect, useMemo } from "react";
import {
  ChevronDownIcon,
  CheckIcon,
  SearchIcon,
  XIcon,
} from "@animateicons/react/lucide";

export default function Selector({
  value,
  onChange,
  options = [],
  placeholder = "Select an option",
  searchable = false,
  className = "",
  triggerClassName = "",
  dropdownClassName = "",
  disabled = false,
  ariaLabel = "Select option",
}) {
  const [isOpen, setIsOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const containerRef = useRef(null);
  const searchInputRef = useRef(null);

  // Normalize options array
  const normalizedOptions = useMemo(() => {
    if (!Array.isArray(options)) return [];
    return options.map((opt) => {
      if (typeof opt === "object" && opt !== null) {
        return {
          label: opt.label !== undefined ? String(opt.label) : String(opt.value),
          value: opt.value !== undefined ? opt.value : opt.label,
          icon: opt.icon || null,
        };
      }
      return {
        label: String(opt),
        value: opt,
        icon: null,
      };
    });
  }, [options]);

  const selectedOption = useMemo(() => {
    if (value === undefined || value === null || value === "") return null;
    return (
      normalizedOptions.find((opt) => String(opt.value) === String(value)) || null
    );
  }, [normalizedOptions, value]);

  // Filter options by search term
  const filteredOptions = useMemo(() => {
    if (!searchTerm.trim()) return normalizedOptions;
    const term = searchTerm.toLowerCase();
    return normalizedOptions.filter((opt) =>
      opt.label.toLowerCase().includes(term)
    );
  }, [normalizedOptions, searchTerm]);

  // Click outside and escape listeners
  useEffect(() => {
    if (!isOpen) return;

    const handleClickOutside = (e) => {
      if (containerRef.current && !containerRef.current.contains(e.target)) {
        setIsOpen(false);
        setSearchTerm("");
      }
    };

    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        setIsOpen(false);
        setSearchTerm("");
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen]);

  // Focus search input on open
  useEffect(() => {
    if (isOpen && searchInputRef.current) {
      searchInputRef.current.focus();
    }
  }, [isOpen]);

  const handleSelect = (val, opt) => {
    if (onChange) onChange(val, opt);
    setIsOpen(false);
    setSearchTerm("");
  };

  const showSearch =
    searchable !== false &&
    (searchable === true || normalizedOptions.length > 6);

  return (
    <div ref={containerRef} className={`relative inline-block ${className}`.trim()}>
      {/* Trigger Button */}
      <button
        type="button"
        disabled={disabled}
        onClick={() => !disabled && setIsOpen((prev) => !prev)}
        aria-haspopup="listbox"
        aria-expanded={isOpen}
        aria-label={ariaLabel}
        className={`w-full flex items-center justify-between gap-2.5 px-3.5 py-2.5 rounded-xl border border-slate-200 bg-slate-50 hover:bg-white text-xs sm:text-sm font-bold text-[#1b1969] transition-all cursor-pointer shadow-xs focus:outline-none focus:border-[#1b1969] select-none ${
          disabled ? "opacity-50 cursor-not-allowed" : ""
        } ${
          isOpen ? "border-[#1b1969] ring-2 ring-[#1b1969]/10 bg-white shadow-md" : ""
        } ${triggerClassName}`.trim()}
      >
        <span className="truncate">
          {selectedOption ? selectedOption.label : placeholder}
        </span>
        <ChevronDownIcon
          size={16}
          className={`text-slate-400 shrink-0 transition-transform duration-200 ${
            isOpen ? "rotate-180 text-[#1b1969]" : ""
          }`}
        />
      </button>

      {/* Dropdown Menu */}
      {isOpen && (
        <div
          role="listbox"
          className={`absolute left-0 top-full mt-1.5 w-full min-w-[210px] bg-white border border-slate-200/90 rounded-2xl shadow-xl z-50 overflow-hidden flex flex-col py-1.5 animate-in fade-in zoom-in-95 duration-150 ${dropdownClassName}`.trim()}
        >
          {/* Optional Search Filter */}
          {showSearch && (
            <div className="p-2 border-b border-slate-100 bg-white sticky top-0 z-10">
              <div className="relative">
                <SearchIcon
                  size={14}
                  className="absolute left-2.5 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none"
                />
                <input
                  ref={searchInputRef}
                  type="text"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  placeholder="Search options..."
                  className="w-full pl-8 pr-7 py-1.5 text-xs bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:border-[#1b1969] focus:bg-white text-slate-800 font-semibold"
                />
                {searchTerm && (
                  <button
                    type="button"
                    onClick={() => setSearchTerm("")}
                    className="absolute right-2 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 p-0.5 rounded cursor-pointer"
                  >
                    <XIcon size={12} />
                  </button>
                )}
              </div>
            </div>
          )}

          {/* Options List */}
          <div className="overflow-y-auto max-h-56 py-1 divide-y divide-slate-50">
            {filteredOptions.length === 0 ? (
              <div className="px-4 py-3 text-xs text-slate-400 font-medium text-center italic">
                No matching options
              </div>
            ) : (
              filteredOptions.map((opt) => {
                const isSelected =
                  selectedOption &&
                  String(selectedOption.value) === String(opt.value);
                return (
                  <button
                    key={String(opt.value)}
                    type="button"
                    role="option"
                    aria-selected={isSelected}
                    onClick={() => handleSelect(opt.value, opt)}
                    className={`w-full px-3.5 py-2 text-left text-xs sm:text-sm font-bold flex items-center justify-between gap-2 transition-colors cursor-pointer select-none ${
                      isSelected
                        ? "bg-amber-50/90 text-amber-900 font-extrabold"
                        : "text-slate-700 hover:bg-slate-50 hover:text-[#1b1969]"
                    }`}
                  >
                    <span className="truncate">{opt.label}</span>
                    {isSelected && (
                      <CheckIcon size={14} className="text-amber-600 shrink-0" />
                    )}
                  </button>
                );
              })
            )}
          </div>
        </div>
      )}
    </div>
  );
}

