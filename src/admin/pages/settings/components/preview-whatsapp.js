import RenderImage from "../../../components/render-image";
import { MessageCircleIcon } from "@animateicons/react/lucide";

export default function PreviewWhatsApp({ data, logo }) {
  if (!data.phone_number) {
    return (
      <p className="p-5 text-xs font-semibold text-slate-500 dark:text-slate-400 bg-white dark:bg-[#0c102c]">
        Not configured. The WhatsApp button is hidden on the website until a phone number is saved.
      </p>
    );
  }

  return (
    <div className="p-4 sm:p-5 bg-white dark:bg-[#0c102c]">
      <div className="max-w-sm rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-800">
        <div className="flex items-center gap-3 p-3 bg-[#075e54] text-white">
          <div className="w-10 h-10 rounded-full bg-white p-1 overflow-hidden shrink-0">
            <RenderImage
              fileKey={data.avatar || logo}
              alt={data.account_name}
              className="w-full h-full object-contain"
            />
          </div>
          <div className="min-w-0">
            <p className="text-sm font-bold truncate">{data.account_name}</p>
            <p className="text-[11px] text-white/80 truncate">{data.status_message}</p>
          </div>
        </div>
        <div className="p-3 space-y-3 bg-slate-100 dark:bg-slate-900">
          {data.chat_message && (
            <p className="inline-block px-3 py-2 rounded-xl bg-white dark:bg-slate-800 text-xs text-slate-800 dark:text-slate-100">
              {data.chat_message}
            </p>
          )}
          <p className="px-3 py-2 rounded-full bg-white dark:bg-slate-800 text-xs text-slate-400">
            {data.placeholder}
          </p>
        </div>
      </div>
      <p className="mt-2 flex items-center gap-1.5 text-[11px] font-semibold text-slate-500 dark:text-slate-400">
        <MessageCircleIcon size={12} className="text-emerald-500" />
        Messages go to +{data.phone_number}
      </p>
    </div>
  );
}
