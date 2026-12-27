import RenderIcon from "@/components/global/render-icon";
import { normalizePhone } from "@/utils/format";

function InfoCard({ icon, badge, title, children }) {
  return (
    <div className="bg-white rounded-3xl p-3 sm:p-6 border border-slate-200/90 shadow-sm hover:shadow-md hover:border-amber-400/80 transition-all duration-300">
      <div className="flex items-start gap-4">
        <div className="w-12 h-12 rounded-2xl bg-[#131943] text-amber-400 flex items-center justify-center shrink-0 shadow-xs">
          <RenderIcon name={icon} size={22} />
        </div>
        <div className="flex-1 min-w-0">
          {badge && (
            <span className="text-[11px] font-bold text-amber-600 uppercase tracking-wider">
              {badge}
            </span>
          )}
          {title && <h3 className="text-base font-bold text-[#1b1969] mt-0.5 mb-1.5">{title}</h3>}
          {children}
        </div>
      </div>
    </div>
  );
}

function ContactDirectoryCard({ card }) {
  const type = card?.type || "office";

  if (type === "phone") {
    const phones = (card.numbers || []).filter(Boolean);
    if (!card.toll_free && !phones.length && !card.title) return null;

    return (
      <InfoCard icon={card.icon} badge={card.badge} title={card.title}>
        <div className="flex flex-col gap-1 text-xs sm:text-sm text-slate-700 font-semibold">
          {card.toll_free && (
            <a
              href={`tel:${normalizePhone(card.toll_free)}`}
              className="text-amber-600 font-bold hover:underline inline-flex items-center gap-1.5"
            >
              <span>{[card.toll_free_label, card.toll_free].filter(Boolean).join(" ")}</span>
            </a>
          )}
          {phones.map((ph, idx) => (
            <a key={idx} href={`tel:${normalizePhone(ph)}`} className="hover:text-amber-600 transition-colors">
              {card.number_prefix ? `${card.number_prefix} ${ph}` : ph}
            </a>
          ))}
        </div>
      </InfoCard>
    );
  }

  if (type === "email") {
    const emails = (card.emails || []).filter(Boolean);
    if (!emails.length && !card.hours_text && !card.title) return null;

    return (
      <InfoCard icon={card.icon} badge={card.badge} title={card.title}>
        <div className="flex flex-col gap-1 text-xs sm:text-sm font-semibold text-slate-700">
          {emails.map((em, idx) => (
            <a key={idx} href={`mailto:${em}`} className="hover:text-amber-600 transition-colors break-words">
              {em}
            </a>
          ))}
        </div>
        {
          card.hours_text && (
            <div className="mt-4 pt-3 border-t border-slate-100 flex items-center gap-2 text-xs text-slate-500 font-medium">
              <RenderIcon name={card.hours_icon} size={14} className="text-amber-500" />
              <span>{card.hours_text}</span>
            </div>
          )
        }
      </InfoCard>
    );
  }

  const addresses = (card.addresses?.length ? card.addresses : [card.address]).filter(Boolean);

  return (
    <InfoCard icon={card.icon} badge={card.badge} title={card.title}>
      {card.company_name && (
        <p className="text-xs sm:text-sm text-slate-700 font-semibold leading-relaxed">
          {card.company_name}
        </p>
      )}
      {addresses.map((addr, idx) => (
        <p key={idx} className="text-xs sm:text-sm text-slate-600 font-medium leading-relaxed mt-1">
          {addr}
        </p>
      ))}
      {card.map_link && card.map_link_text && (
        <a
          href={card.map_link}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 text-xs font-bold text-amber-600 hover:text-amber-700 hover:underline mt-2.5"
        >
          <span>{card.map_link_text}</span>
          <RenderIcon name={card.map_link_icon} size={13} />
        </a>
      )}
    </InfoCard>
  );
}

export default function ContactInfo({ data = {} }) {
  const cards = Array.isArray(data?.cards)
    ? data.cards
    : [
      data?.office && { type: "office", ...data.office },
      data?.phone && { type: "phone", ...data.phone },
      data?.email && { type: "email", ...data.email },
    ].filter(Boolean);

  return (
    <div className="flex flex-col gap-4">
      {cards.map((card, idx) => (
        <ContactDirectoryCard key={idx} card={card} />
      ))}
    </div>
  );
}
