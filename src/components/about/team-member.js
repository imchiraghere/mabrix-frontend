import { LinkedinIcon, UserIcon } from "@animateicons/react/lucide";
import SectionHeading from "@/components/global/section-heading";
import Tag from "@/components/global/tag";
import RenderImage from "@/components/global/render-image";
import { CONTAINER_CLASS } from "@/utils/const";

export default function TeamMember({ data }) {
  if (!data) return null;

  return (
    <section className="py-6 sm:py-8 lg:py-10 bg-white relative overflow-hidden">
      <div className={CONTAINER_CLASS}>
        <SectionHeading
          tag_title={data?.tag_title}
          title_dark={data?.title_dark}
          title_light={data?.title_light}
          desc={data?.desc}
          align="center"
          descClassName="max-w-3xl mx-auto"
        />

        {Array.isArray(data?.members) && data.members.length > 0 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-6 mt-6">
            {data.members.map((member, index) => (
              <div
                key={member.id || member.name || index}
                className="relative bg-white rounded-2xl border border-slate-200/85 shadow-xs hover:shadow-xl hover:border-amber-400/70 hover:-translate-y-1 transition-all duration-300 overflow-hidden flex flex-col group"
              >
                  <div className="relative w-full aspect-[4/3] sm:aspect-[4/4.2] bg-slate-100 overflow-hidden">
                    <RenderImage
                      fileKey={member?.image}
                      alt={member?.name || "Team member"}
                      className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                      fallback={
                        <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-slate-100 to-slate-200 text-[#1b1969]/35">
                          <UserIcon size={52} />
                        </div>
                      }
                    />
                  </div>

                  <div className="p-3 sm:p-5 bg-slate-50/70 flex-1 flex flex-col justify-between gap-3">
                    <div>
                      {(member?.tag || member?.linkedin) && (
                        <div className="flex items-center justify-between gap-2 mb-3">
                          {member?.tag ? (
                            <Tag
                              text={member.tag}
                              dotClassName="!w-2 !h-2"
                              className="py-0.5 px-2.5"
                              textClassName="text-[11px]"
                            />
                          ) : (
                            <span />
                          )}

                          {member?.linkedin && (
                            <a
                              href={member.linkedin}
                              target="_blank"
                              rel="noopener noreferrer"
                              aria-label={`${member?.name || "Team member"} LinkedIn`}
                              className="w-7 h-7 rounded-lg flex items-center justify-center text-[#0077b5] hover:bg-[#0077b5]/10 transition-colors shrink-0"
                            >
                              <LinkedinIcon size={16} />
                            </a>
                          )}
                        </div>
                      )}

                      {member?.name && (
                        <h3 className="text-base sm:text-lg font-bold text-[#1b1969] leading-snug">
                          {member.name}
                        </h3>
                      )}

                      {member?.role && (
                        <p className="text-xs sm:text-sm font-medium text-slate-600 mt-0.5 leading-snug">
                          {member.role}
                        </p>
                      )}
                    </div>

                    {member?.about && (
                      <div className="pt-2 border-t border-slate-200/75">
                        <span className="block text-[10px] font-bold uppercase tracking-wider text-slate-400">
                          About
                        </span>
                      </div>
                    )}
                  </div>

                  {member?.about && (
                    <div className="absolute inset-0 z-10 bg-white/95 backdrop-blur-xs p-5 flex flex-col justify-between translate-y-full group-hover:translate-y-0 group-focus-within:translate-y-0 transition-transform duration-500 ease-out">
                      <div>
                        {(member?.tag || member?.linkedin) && (
                          <div className="flex items-center justify-between gap-2 mb-3">
                            {member?.tag ? (
                              <Tag
                                text={member.tag}
                                dotClassName="!w-2 !h-2"
                                className="py-0.5 px-2.5"
                                textClassName="text-[11px]"
                              />
                            ) : (
                              <span />
                            )}

                            {member?.linkedin && (
                              <a
                                href={member.linkedin}
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label={`${member?.name || "Team member"} LinkedIn`}
                                className="w-7 h-7 rounded-lg flex items-center justify-center text-[#0077b5] hover:bg-[#0077b5]/10 transition-colors shrink-0"
                              >
                                <LinkedinIcon size={16} />
                              </a>
                            )}
                          </div>
                        )}

                        {member?.name && (
                          <h3 className="text-base sm:text-lg font-bold text-[#1b1969] leading-snug">
                            {member.name}
                          </h3>
                        )}

                        {member?.role && (
                          <p className="text-xs sm:text-sm font-medium text-slate-600 mt-0.5 leading-snug">
                            {member.role}
                          </p>
                        )}
                      </div>

                      <div className="pt-3 mt-3 border-t border-slate-200/80 flex-1 overflow-y-auto">
                        <span className="block text-[10px] font-bold uppercase tracking-wider text-amber-600 mb-1.5">
                          About
                        </span>
                        <p className="text-xs sm:text-sm text-slate-700 font-medium leading-relaxed">
                          {member.about}
                        </p>
                      </div>
                    </div>
                  )}
                </div>
            ))}
              </div>
            )}
          </div>
    </section>
  );
}
