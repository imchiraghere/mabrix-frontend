import React, { useMemo, useState } from "react";
import { ArrowRightIcon, BriefcaseIcon, ChevronDownIcon, CircleCheckIcon, ClockIcon, MapPinIcon, SearchIcon } from "@animateicons/react/lucide";
import SectionHeading from "@/components/global/section-heading";
import { CONTAINER_CLASS } from "@/utils/const";

const CareerOpenings = ({ data, onApplyRole }) => {
  const jobs = useMemo(() => (Array.isArray(data?.jobs) ? data.jobs : []), [data?.jobs]);
  const [selectedDept, setSelectedDept] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [expandedId, setExpandedId] = useState(null);

  const departments = useMemo(() => {
    const unique = new Set(jobs.map((job) => job?.department).filter(Boolean));
    return ["All", ...Array.from(unique)];
  }, [jobs]);

  const filteredJobs = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return jobs.filter((job) => {
      const matchesDept = selectedDept === "All" || job?.department === selectedDept;
      if (!matchesDept) return false;
      if (!query) return true;
      return [job?.title, job?.department, job?.location, job?.summary]
        .filter(Boolean)
        .some((val) => val.toLowerCase().includes(query));
    });
  }, [jobs, selectedDept, searchQuery]);

  if (!data || jobs.length === 0) return null;

  return (
    <section id="open-positions" className="py-6 lg:py-10 bg-slate-50/70 border-y border-slate-200/70">
      <div className={CONTAINER_CLASS}>
        <SectionHeading data={data} align="center" className="max-w-3xl" />

        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-8">
          <div className="flex flex-wrap items-center gap-2">
            {departments.map((dept) => {
              const isActive = selectedDept === dept;
              return (
                <button
                  key={dept}
                  type="button"
                  onClick={() => setSelectedDept(dept)}
                  className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer ${isActive
                    ? "bg-[#1b1969] text-white shadow-md"
                    : "bg-white text-slate-600 border border-slate-200 hover:border-amber-400 hover:text-[#1b1969]"
                    }`}
                >
                  {dept}
                </button>
              );
            })}
          </div>

          <div className="relative w-full lg:w-80">
            <SearchIcon
              size={16}
              className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none"
            />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search role, skill, or city..."
              className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-white border border-slate-200 focus:border-amber-500 focus:ring-2 focus:ring-amber-500/15 text-xs sm:text-sm font-semibold text-slate-800 placeholder:text-slate-400 outline-none transition-all"
            />
          </div>
        </div>

        {filteredJobs.length === 0 ? (
          <div className="rounded-3xl bg-white border border-slate-200 p-10 text-center max-w-xl mx-auto">
            <p className="text-base font-bold text-[#1b1969]">No matching roles found</p>
            <p className="text-xs sm:text-sm text-slate-500 font-semibold mt-1.5">
              Try clearing your filter or submit a general application in the form below.
            </p>
          </div>
        ) : (
          <div className="space-y-4">
            {filteredJobs.map((job, idx) => {
              const jobKey = job?.id || idx;
              const isExpanded = expandedId === jobKey;
              const responsibilities = Array.isArray(job?.responsibilities) ? job.responsibilities : [];
              const requirements = Array.isArray(job?.requirements) ? job.requirements : [];

              return (
                <div
                  key={jobKey}
                  className={`rounded-3xl bg-white border transition-all duration-300 overflow-hidden ${isExpanded
                    ? "border-amber-400 shadow-[0_14px_34px_rgba(255,190,24,0.16)]"
                    : "border-slate-200/90 hover:border-amber-400/80 shadow-xs hover:shadow-[0_14px_34px_rgba(27,25,105,0.06)]"
                    }`}
                >
                  <div className="p-5 sm:p-7 flex flex-col lg:flex-row lg:items-center justify-between gap-5">
                    <div className="space-y-2.5 flex-1">
                      <div className="flex flex-wrap items-center gap-2">
                        {job?.department && (
                          <span className="inline-flex items-center px-3 py-1 rounded-full bg-[#1b1969]/8 text-[#1b1969] text-xs font-bold">
                            {job?.department}
                          </span>
                        )}
                        {job?.type && (
                          <span className="inline-flex items-center px-3 py-1 rounded-full bg-amber-400/15 text-amber-700 text-xs font-bold">
                            {job?.type}
                          </span>
                        )}
                        {job?.salary && (
                          <span className="inline-flex items-center px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 text-xs font-bold">
                            {job?.salary}
                          </span>
                        )}
                      </div>

                      <h3
                        className={`text-base sm:text-lg lg:text-xl font-bold text-left transition-colors ${isExpanded ? "text-amber-600" : "text-[#1b1969]"
                          }`}
                      >
                        {job?.title}
                      </h3>

                      {job?.summary && (
                        <p className="text-xs sm:text-sm text-slate-600 font-semibold leading-relaxed max-w-3xl text-justify sm:text-left">
                          {job?.summary}
                        </p>
                      )}

                      <div className="flex flex-wrap items-center gap-x-5 gap-y-2 pt-1 text-xs font-semibold text-slate-500">
                        {job?.location && (
                          <span className="inline-flex items-center gap-1.5">
                            <MapPinIcon size={14} className="text-amber-500" />
                            <span>{job?.location}</span>
                          </span>
                        )}
                        {job?.experience && (
                          <span className="inline-flex items-center gap-1.5">
                            <ClockIcon size={14} className="text-amber-500" />
                            <span>{job?.experience}</span>
                          </span>
                        )}
                        {job?.department && (
                          <span className="inline-flex items-center gap-1.5">
                            <BriefcaseIcon size={14} className="text-amber-500" />
                            <span>{job?.department}</span>
                          </span>
                        )}
                      </div>
                    </div>

                    <div className="flex flex-wrap sm:flex-nowrap items-center gap-3 shrink-0">
                      {(responsibilities.length > 0 || requirements.length > 0) && (
                        <button
                          type="button"
                          onClick={() => setExpandedId(isExpanded ? null : jobKey)}
                          aria-expanded={isExpanded}
                          className={`inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl border text-xs sm:text-sm font-bold transition-colors cursor-pointer ${isExpanded
                            ? "border-amber-400 bg-amber-400/10 text-[#1b1969]"
                            : "border-slate-200 hover:border-[#1b1969] text-slate-700 hover:text-[#1b1969]"
                            }`}
                        >
                          <span>{isExpanded ? "Hide Details" : "View Details"}</span>
                          <ChevronDownIcon
                            size={15}
                            className={`transition-transform duration-300 ease-in-out ${isExpanded ? "rotate-180" : "rotate-0"}`}
                          />
                        </button>
                      )}

                      <button
                        type="button"
                        onClick={() => onApplyRole?.(job?.title)}
                        className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-[#ffbe18] hover:bg-[#ffcb45] text-[#0c1033] text-xs sm:text-sm font-bold shadow-sm hover:shadow-md transition-all cursor-pointer"
                      >
                        <span>Apply Now</span>
                        <ArrowRightIcon size={15} />
                      </button>
                    </div>
                  </div>

                  {(responsibilities.length > 0 || requirements.length > 0) && (
                    <div
                      className={`grid transition-[grid-template-rows,opacity] duration-300 ease-in-out ${isExpanded ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}
                    >
                      <div className="overflow-hidden">
                        <div className="px-5 sm:px-7 pb-6 pt-4 border-t border-slate-100 bg-slate-50/50 grid grid-cols-1 md:grid-cols-2 gap-6">
                          {responsibilities.length > 0 && (
                            <div>
                              <h4 className="text-xs font-bold uppercase tracking-wider text-[#1b1969] mb-3">
                                Key Responsibilities
                              </h4>
                              <ul className="space-y-2">
                                {responsibilities.map((item, i) => (
                                  <li key={i} className="flex items-start gap-2 text-xs sm:text-sm text-slate-600 font-semibold">
                                    <CircleCheckIcon size={15} className="text-amber-500 shrink-0 mt-0.5" />
                                    <span>{item}</span>
                                  </li>
                                ))}
                              </ul>
                            </div>
                          )}

                          {requirements.length > 0 && (
                            <div>
                              <h4 className="text-xs font-bold uppercase tracking-wider text-[#1b1969] mb-3">
                                What We Look For
                              </h4>
                              <ul className="space-y-2">
                                {requirements.map((item, i) => (
                                  <li key={i} className="flex items-start gap-2 text-xs sm:text-sm text-slate-600 font-semibold">
                                    <CircleCheckIcon size={15} className="text-[#1b1969] shrink-0 mt-0.5" />
                                    <span>{item}</span>
                                  </li>
                                ))}
                              </ul>
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
};

export default CareerOpenings;
