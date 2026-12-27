import SectionHeading from "@/components/global/section-heading";
import RenderImage from "@/components/global/render-image";
import RenderIcon from "@/components/global/render-icon";
import { CONTAINER_CLASS } from "@/utils/const";
import { parseStringToArray } from "@/utils/array-helpers";

export default function AboutLeadership({ data }) {
  if (!data) return null;

  return (
    <section className="py-6 sm:py-8 lg:py-10 bg-slate-50/70 relative overflow-hidden">
      <div className="absolute top-1/3 left-0 w-96 h-96 bg-amber-400/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 right-0 w-96 h-96 bg-orange-400/10 rounded-full blur-3xl pointer-events-none" />

      <div className={CONTAINER_CLASS}>
        <SectionHeading
          tag_title={data?.tag_title}
          title_dark={data?.title_dark}
          title_light={data?.title_light}
          desc={data?.desc}
          align="center"
        />

        {
          data?.members?.length > 0 && (
            <div className="space-y-6 lg:space-y-6 my-4">
              {data.members.map((leader, index) => {
                const isReversed = index % 2 === 1;
                const focusAreasList = parseStringToArray(leader?.focus_areas);
                const achievementsList = parseStringToArray(leader?.achievements);

                return (
                  <div
                    key={leader?.id ?? index}
                    className="bg-white rounded-3xl p-3 sm:p-5 border border-slate-200/90 hover:border-amber-400 shadow-sm hover:shadow-2xl hover:shadow-amber-500/15 transition-all duration-500 group relative overflow-hidden"
                  >
                    <div className="absolute -right-16 -top-16 w-60 h-60 bg-amber-400/15 rounded-full blur-3xl group-hover:bg-amber-400/25 transition-all duration-500 pointer-events-none" />
                    <div className="absolute -left-16 -bottom-16 w-60 h-60 bg-orange-400/15 rounded-full blur-3xl group-hover:bg-orange-400/25 transition-all duration-500 pointer-events-none" />

                    < div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch relative z-10">
                      <div
                        className={`lg:col-span-5 xl:col-span-4 h-full flex flex-col ${isReversed ? "lg:order-2" : "lg:order-1"
                          }`}
                      >
                        <div className="w-full h-full min-h-[380px] sm:min-h-[440px] rounded-2xl overflow-hidden relative shadow-md shadow-amber-500/10 border-2 border-amber-400/80 ring-2 ring-amber-400/30 group-hover:border-amber-500 group-hover:shadow-lg group-hover:shadow-amber-500/30 transition-all duration-300 bg-amber-50/20">
                          <RenderImage
                            fileKey={leader?.image}
                            alt={leader?.name}
                            className="w-full h-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/15 to-transparent pointer-events-none" />

                          {leader?.tag && (
                            <div className="absolute top-3.5 left-3.5 right-3.5 flex items-center justify-between pointer-events-none">
                              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-950/70 backdrop-blur-md border border-amber-400/50 text-amber-300 text-xs font-bold shadow-md">
                                <RenderIcon name={leader?.tag_icon} size={13} className="text-amber-400" />
                                <span>{leader.tag}</span>
                              </span>
                            </div>
                          )}

                          <div className="absolute bottom-3.5 left-3.5 right-3.5 text-white pointer-events-none">
                            <div className="bg-slate-950/70 backdrop-blur-md border border-amber-400/40 rounded-xl px-3.5 py-2.5">
                              {leader?.company && (
                                <p className="text-[10px] font-bold text-amber-400 uppercase tracking-wider">
                                  {leader.company}
                                </p>
                              )}
                              {leader?.name && (
                                <p className="text-xs sm:text-sm md:text-base font-bold text-white leading-tight">
                                  {leader.name}
                                </p>
                              )}
                            </div>
                          </div>
                        </div>
                      </div>

                      <div className={`lg:col-span-7 xl:col-span-8 flex flex-col justify-between ${isReversed ? "lg:order-1" : "lg:order-2"}`}>
                        <div>
                          <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-slate-100">
                            <div className="flex items-center gap-2">
                              {leader?.role && (
                                <span className="text-xs font-bold uppercase tracking-wider text-amber-800 bg-amber-100/80 px-3 py-1 rounded-full border border-amber-300/80">
                                  {leader.role}
                                </span>
                              )}
                              {leader?.location && (
                                <span className="text-xs font-semibold text-slate-500 hidden sm:inline">
                                  • {leader.location}
                                </span>
                              )}
                            </div>

                            {leader?.linkedin && (
                              <a
                                href={leader.linkedin}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#0077b5]/10 hover:bg-[#0077b5] text-[#0077b5] hover:text-white border border-[#0077b5]/30 text-xs font-bold transition-all duration-300 shadow-xs hover:scale-105"
                                title={leader?.linkedin_label}
                              >
                                <RenderIcon name={leader?.linkedin_icon} size={14} />
                                {leader?.linkedin_label && <span>{leader.linkedin_label}</span>}
                              </a>
                            )}
                          </div>

                          <div className="mt-3.5">
                            {leader?.name && (
                              <h3 className="text-2xl sm:text-3xl font-black text-[#1b1969] tracking-tight leading-tight hover:text-amber-600 transition-colors cursor-pointer w-fit">
                                {leader.name}
                              </h3>
                            )}
                            {leader?.role && (
                              <p className="text-xs sm:text-sm md:text-base font-bold text-amber-600 mt-0.5">
                                {leader.role}
                              </p>
                            )}

                            {leader?.credentials && (
                              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-lg bg-amber-50/70 text-amber-900 text-xs sm:text-sm font-semibold mt-2.5 border border-amber-200/80 shadow-xs">
                                <RenderIcon
                                  name={leader?.credentials_icon}
                                  size={15}
                                  className="text-amber-600 shrink-0"
                                />
                                <span>{leader.credentials}</span>
                              </div>
                            )}
                          </div>

                          {leader?.bio && (
                            <p className="text-xs sm:text-sm text-slate-700 font-semibold leading-relaxed my-3 text-justify">
                              {leader.bio}
                            </p>
                          )}

                          {leader?.quote && (
                            <div className="bg-amber-50/80 border-l-4 border-amber-500 px-3.5 py-2.5 rounded-r-xl my-3 text-xs sm:text-sm font-semibold text-amber-950 italic text-justify">
                              &quot;{leader.quote}&quot;
                            </div>
                          )}

                          {focusAreasList.length > 0 && (
                            <div className="flex flex-wrap items-center gap-1.5 my-3">
                              {leader?.focus_areas_label && (
                                <span className="text-xs font-bold text-slate-500 mr-1">
                                  {leader.focus_areas_label}
                                </span>
                              )}
                              {focusAreasList.map((tag, tIdx) => (
                                <span
                                  key={tIdx}
                                  className="px-2.5 py-0.5 rounded-lg bg-slate-100 text-slate-700 text-xs font-semibold border border-slate-200"
                                >
                                  {tag}
                                </span>
                              ))}
                            </div>
                          )}
                        </div>

                        {achievementsList.length > 0 && (
                          <div className="pt-3 border-t border-slate-100">
                            {leader?.achievements_label && (
                              <h4 className="text-xs sm:text-sm font-bold text-slate-500 uppercase tracking-wider mb-2.5">
                                {leader.achievements_label}
                              </h4>
                            )}

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                              {achievementsList.map((item, aIdx) => (
                                <div
                                  key={aIdx}
                                  className="flex items-start gap-2.5 text-xs sm:text-sm font-semibold text-amber-950 bg-amber-50/80 border border-amber-200/90 hover:bg-slate-50 hover:border-slate-200 hover:text-slate-700 p-2.5 rounded-xl transition-all duration-200 shadow-xs"
                                >
                                  <RenderIcon
                                    name={leader?.achievements_icon}
                                    size={16}
                                    className="text-amber-600 shrink-0 mt-0.5"
                                  />
                                  <span>{item}</span>
                                </div>
                              ))}
                            </div>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
      </div>
    </section>
  );
}
