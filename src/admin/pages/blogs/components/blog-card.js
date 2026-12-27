
import Button from "../../../components/button";
import RenderImage from "../../../components/render-image";
import {
  PencilIcon,
  Trash2Icon,
  CalendarIcon,
  ClockIcon,
} from "@animateicons/react/lucide";

export default function BlogCard({ post, onEdit, onDelete, onToggleStatus }) {
  if (!post) return null;

  const cardTitle = post.title_dark
    ? `${post.title_dark} ${post.title_light || ""}`.trim()
    : post.title || "";

  return (
    <article className="group bg-white dark:bg-[#101438] rounded-3xl border border-slate-200/90 dark:border-slate-800 overflow-hidden shadow-xs hover:shadow-xl hover:-translate-y-0.5 transition-all duration-300 flex flex-col justify-between">
      <div>
        {/* Thumbnail Image with Category Badge Floating (Identical to Web UI) */}
        <div className="relative aspect-[16/10] w-full overflow-hidden bg-slate-100 dark:bg-slate-800">
          {
            post.bg_img ? (
              <RenderImage
                fileKey={post.bg_img}
                alt={cardTitle}
                loading="lazy"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center bg-slate-100 dark:bg-slate-800 text-slate-400 text-xs font-semibold">
                No Image
              </div>
            )
          }

          {post.category && (
            <div className="absolute top-3 left-3 z-10">
              <span className="inline-block px-3 py-1 rounded-full text-[11px] font-bold bg-[#1b1969]/90 text-amber-300 backdrop-blur-md shadow-xs border border-white/10">
                {post.category}
              </span>
            </div>
          )}

          {post.status && (
            <div className="absolute top-3 right-3 z-10">
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  onToggleStatus && onToggleStatus(post);
                }}
                title={onToggleStatus ? `Click to switch to ${post.status === "Published" ? "Draft" : "Published"}` : undefined}
                className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[10px] font-bold backdrop-blur-md shadow-xs transition-all ${
                  onToggleStatus ? "cursor-pointer hover:scale-105" : ""
                } ${post.status === "Published"
                  ? "bg-emerald-600/90 text-white"
                  : "bg-slate-700/90 text-slate-200"
                  }`}
              >
                <span
                  className={`w-1.5 h-1.5 rounded-full ${post.status === "Published"
                    ? "bg-emerald-200 animate-pulse"
                    : "bg-slate-400"
                    }`}
                />
                {post.status}
              </button>
            </div>
          )}
        </div>

        {/* Card Content */}
        <div className="p-4 sm:p-5 pb-2">
          <div className="flex items-center gap-3 text-xs font-semibold text-slate-500 mb-2.5">
            {post.date && (
              <span className="flex items-center gap-1.5">
                <CalendarIcon size={13} className="text-amber-500" />
                {post.date}
              </span>
            )}
            {post.read_time && (
              <span className="flex items-center gap-1.5">
                <ClockIcon size={13} className="text-slate-400" />
                {post.read_time}
              </span>
            )}
          </div>

          <h3 className="text-sm sm:text-base font-bold text-[#1b1969] dark:text-white leading-snug line-clamp-2 mb-2 group-hover:text-amber-600 transition-colors">
            {post.title_dark ? (
              <>
                <span>{post.title_dark} </span>
                <span className="text-amber-500">{post.title_light}</span>
              </>
            ) : (
              cardTitle
            )}
          </h3>

          <div className="inline-flex items-center gap-1 text-[11px] font-mono text-slate-400 dark:text-slate-400 bg-slate-100 dark:bg-slate-800/80 px-2 py-0.5 rounded-md mb-2.5 max-w-full truncate">
            <span>/blogs/{post.slug_url}</span>
          </div>

          {post.desc && (
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 font-medium leading-relaxed line-clamp-3 mb-3">
              {post.desc}
            </p>
          )}
        </div>
      </div>

      {/* Card Footer Matching Web UI */}
      <div className="p-4 sm:p-5 pt-3 border-t border-slate-100/80 dark:border-slate-800 mt-2 flex items-center justify-between">
        <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">
          {post.author ? `By ${post.author}` : ""}
        </span>

        <div className="flex items-center gap-1.5">
          <Button
            size="xs"
            variant="outline"
            onClick={() => onEdit && onEdit(post)}
            title="Edit Article"
          >
            <PencilIcon size={13} className="mr-1" />
            Edit
          </Button>
          <Button
            size="xs"
            variant="ghost"
            className="text-slate-400 hover:text-rose-500 !p-1.5"
            onClick={() => onDelete && onDelete(post._id || post.id)}
            title="Delete Article"
          >
            <Trash2Icon size={14} />
          </Button>
        </div>
      </div>
    </article >
  );
}
