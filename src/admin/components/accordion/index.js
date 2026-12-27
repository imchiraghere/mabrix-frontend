import React, { useState } from "react";
import { ChevronDownIcon, PencilIcon, SparklesIcon } from "@animateicons/react/lucide";
import Button from "../button";
import ToggleSwitch from "../toggle";

export default function Accordion({
  index,
  title,
  subtitle,
  icon: IconComp = SparklesIcon,
  isOpenDefault = false,
  isOpen: controlledIsOpen,
  onToggle,
  onEdit,
  badge,
  isActive,
  isPublished,
  onStatusToggle,
  canEdit = true,
  extraActions,
  children,
}) {
  const [internalOpen, setInternalOpen] = useState(isOpenDefault);
  const isControlled = typeof controlledIsOpen === "boolean";
  const isOpen = isControlled ? controlledIsOpen : internalOpen;

  const published = isActive !== undefined ? isActive : isPublished !== undefined ? isPublished : true;

  const handleToggle = () => {
    if (isControlled) {
      onToggle && onToggle(!isOpen);
    } else {
      setInternalOpen((prev) => !prev);
    }
  };

  return (
    <div className="bg-white dark:bg-[#0c102b] border border-slate-300 dark:border-slate-800 rounded-xl sm:rounded-xl overflow-hidden shadow-xs hover:border-amber-400/50 transition-all duration-300">
      <div className="p-3 sm:p-3 flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-4 bg-slate-50/80 dark:bg-[#101438]/70 border-b border-slate-100 dark:border-slate-800/80">
        <div
          className="flex items-start sm:items-center gap-3 sm:gap-3.5 cursor-pointer flex-1 select-none"
          onClick={handleToggle}
        >
          {index !== undefined && (
            <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-xl sm:rounded-xl bg-gradient-to-br from-[#101438] to-[#1e2669] text-amber-400 font-extrabold text-xs sm:text-sm border border-amber-500/30 flex items-center justify-center shrink-0 shadow-xs">
              {typeof index === "number" ? String(index).padStart(2, "0") : index}
            </div>
          )}

          <div className="flex-1 min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <h3 className="text-sm sm:text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2">
                {IconComp && <IconComp size={16} className="text-amber-500 shrink-0" />}
                <span>{title}</span>
              </h3>
                  {badge !== undefined ? (
                    badge && (
                      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] sm:text-[11px] font-bold bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                        {badge}
                      </span>
                    )
                  ) : (
                    <span
                      className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[10px] sm:text-[11px] font-bold ${published
                          ? "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20"
                          : "bg-slate-200 dark:bg-slate-800 text-slate-500 dark:text-slate-400 border border-slate-300 dark:border-slate-700"
                        }`}
                    >
                      <span
                        className={`w-1.5 h-1.5 rounded-full ${published ? "bg-emerald-500 animate-pulse" : "bg-slate-400"
                          }`}
                      />
                      {published ? "Active" : "Inactive"}
                    </span>
                  )}
                </div>
            {subtitle && (
                <p className="text-xs font-semibold text-slate-500 dark:text-slate-300 mt-0.5 line-clamp-1">
                  {subtitle}
                </p>
              )}
            </div>
          </div>

            <div
              className="flex items-center justify-between sm:justify-end gap-2.5 shrink-0"
              onClick={(e) => e.stopPropagation()}
            >
              {extraActions}

              {onStatusToggle && (
                <ToggleSwitch
                  enabled={published}
                  onChange={canEdit ? onStatusToggle : undefined}
                  disabled={!canEdit}
                />
              )}

              {onEdit && (
            <Button
              size="sm"
              variant="primary"
              className="!text-xs !py-1 !px-2.5 sm:!px-3 sm:!py-1.5"
              leftIcon={
                <PencilIcon
                  size={13}
                  className="transition-transform duration-300 group-hover:rotate-12 group-hover:scale-110"
                />
              }
              onClick={(e) => {
                e.stopPropagation();
                onEdit();
              }}
            >
              Edit Section
            </Button>
          )}

            <button
              type="button"
              onClick={handleToggle}
              aria-label="Toggle section"
              className="w-7 h-7 rounded-lg flex items-center justify-center text-slate-600 hover:text-slate-800 dark:text-slate-300 dark:hover:text-white bg-slate-200 hover:bg-slate-300 dark:bg-slate-800/80 dark:hover:bg-slate-700/80 transition-all duration-200 cursor-pointer"
            >
              <ChevronDownIcon
                size={16}
                className={`transition-transform duration-300 ease-in-out ${isOpen ? "rotate-180 text-amber-500" : ""
                  }`}
              />
            </button>
          </div>
        </div>

        <div
          className={`grid transition-[grid-template-rows,opacity] duration-300 ease-in-out ${isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0 pointer-events-none"
            }`}
        >
          <div className="overflow-hidden">
            <div className="p-3 sm:p-3 bg-slate-100/50 dark:bg-[#070a1f]">
              <div className="rounded-2xl overflow-hidden border border-slate-200/90 dark:border-slate-800 shadow-xs">
                {children}
              </div>
            </div>
          </div>
        </div>
      </div>
      );
}
