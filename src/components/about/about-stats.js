import { CONTAINER_CLASS } from "@/utils/const";
import useCountUp from "@/utils/hooks/use-count-up";
import RenderIcon from "@/components/global/render-icon";

const getGridColsClass = (count) => {
  switch (count) {
    case 1:
      return "grid-cols-1 max-w-md mx-auto";
    case 2:
      return "grid-cols-1 sm:grid-cols-2";
    case 3:
      return "grid-cols-1 sm:grid-cols-3";
    case 4:
      return "grid-cols-2 lg:grid-cols-4";
    case 5:
      return "grid-cols-2 sm:grid-cols-3 lg:grid-cols-5";
    case 6:
      return "grid-cols-2 sm:grid-cols-3 lg:grid-cols-3";
    case 7:
    case 8:
      return "grid-cols-2 sm:grid-cols-3 lg:grid-cols-4";
    default:
      if (count > 8) {
        return "grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5";
      }
      return "grid-cols-2 md:grid-cols-3 lg:grid-cols-5";
  }
};

export default function AboutStats({ stats = [] }) {
  const { sectionRef, numberRefs } = useCountUp(stats);

  if (!stats || stats.length === 0) return null;

  const gridColsClass = getGridColsClass(stats.length);

  return (
    <section
      ref={sectionRef}
      className="py-6 sm:py-8 lg:py-10 bg-gradient-to-br from-slate-950 via-[#101438] to-[#1b1969] text-white relative overflow-hidden border-y border-white/10"
    >
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-amber-400/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl pointer-events-none" />

      <div className={CONTAINER_CLASS}>
        <div className={`grid ${gridColsClass} gap-4 sm:gap-6`}>
          {stats.map((stat, idx) => {
            const initialText = stat.suffix ? `0${stat.suffix}` : "0";

            return (
              <div
                key={stat.id || stat.label || idx}
                className="bg-white/[0.05] hover:bg-white/[0.08] border border-white/10 hover:border-amber-400/50 rounded-2xl sm:rounded-3xl p-3 sm:p-6 text-center transition-all duration-300 transform hover:-translate-y-1 shadow-lg group relative overflow-hidden flex flex-col justify-between"
              >
                <div>
                  <div className="w-10 h-10 sm:w-12 sm:h-12 mx-auto rounded-xl bg-amber-400/15 border border-amber-400/30 flex items-center justify-center text-amber-400 mb-3 group-hover:scale-110 group-hover:bg-amber-400 group-hover:text-slate-950 transition-all duration-300">
                    <RenderIcon name={stat.icon} size={22} />
                  </div>

                  <div
                    ref={(el) => (numberRefs.current[idx] = el)}
                    className="text-2xl sm:text-3xl lg:text-4xl font-black text-white tracking-tight mb-1"
                  >
                    {initialText}
                  </div>

                  <div className="text-xs sm:text-sm lg:text-base font-semibold text-slate-200 mb-1 leading-snug">
                    {stat.label}
                  </div>
                </div>

                {stat.highlight && (
                  <div className="text-xs lg:text-sm font-semibold text-amber-400 mt-2">
                    {stat.highlight}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
