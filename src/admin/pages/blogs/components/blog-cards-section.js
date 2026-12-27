
import { useState } from "react";
import { Formik, Form } from "formik";
import Accordion from "../../../components/accordion";
import Modal from "../../../components/modal";
import Button from "../../../components/button";
import { FormikInput } from "../../../components/input";
import RenderImage from "../../../components/render-image";
import SectionHeading from "../../../components/section-heading";
import ReorderModal from "../../../components/reorder-modal";
import { usePageProvider } from "../provider";
import {
  BookOpenIcon,
  PlusIcon,
  PencilIcon,
  Trash2Icon,
  CalendarIcon,
  ClockIcon,
  HashIcon,
} from "@animateicons/react/lucide";

export default function BlogCardsSection() {
  const {
    blogSection,
    articles,
    openAccordion,
    toggleAccordion,
    activeModal,
    setActiveModal,
    updateSectionHeader,
    handleCreateArticle,
    handleEditArticle,
    handleToggleArticleStatus,
    handleDeleteArticle,
    handleUpdateBlogSequences,
    isSectionActive,
    toggleSectionStatus,
    isSaving,
  } = usePageProvider();

  const [isSequenceModalOpen, setIsSequenceModalOpen] = useState(false);

  return (
    <>
      <Accordion
        index={3}
        title="Blog Articles & Cards Section"
        subtitle="Manage knowledge base section header, category listing, and article posts."
        icon={BookOpenIcon}
        isOpen={openAccordion === "blog-cards"}
        onToggle={() => toggleAccordion("blog-cards")}
        onEdit={() => setActiveModal("blog-section")}
        isActive={isSectionActive("blog-cards")}
        onStatusToggle={() =>
          toggleSectionStatus("blog-cards", "Blog Articles Section")
        }
        extraActions={
          <div className="flex items-center gap-2">
            <Button
              size="sm"
              variant="outline"
              className="!text-xs !py-1 !px-2.5 sm:!px-3 sm:!py-1.5 font-bold"
              leftIcon={<HashIcon size={13} />}
              title="Update card sequence order for all blog articles"
              onClick={(e) => {
                e.stopPropagation();
                setIsSequenceModalOpen(true);
              }}
            >
              Update Sequence
            </Button>
            <Button
              size="sm"
              variant="outline"
              className="!text-xs !py-1 !px-2.5 sm:!px-3 sm:!py-1.5"
              leftIcon={<PlusIcon size={13} />}
              onClick={(e) => {
                e.stopPropagation();
                handleCreateArticle();
              }}
            >
              Add Article
            </Button>
          </div>
        }
      >
        <div className="bg-[#f8fafc] dark:bg-[#0c102b] rounded-2xl border border-slate-200 dark:border-slate-800 p-4 sm:p-6 shadow-xs text-slate-800 dark:text-slate-200 space-y-5">
          {/* Section Heading Preview */}
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 pb-4 border-b border-slate-200/80 dark:border-slate-800">
            <SectionHeading
              align="left"
              tag_title={blogSection.tag_title}
              title_dark={blogSection.title_dark}
              title_light={blogSection.title_light}
              desc={blogSection.desc}
            />

            <div className="flex items-center gap-2">
              <span className="text-xs font-semibold px-2.5 py-1 rounded-lg bg-slate-200/60 dark:bg-slate-800 text-slate-600 dark:text-slate-300">
                {articles.length} Total Articles
              </span>
              <Button
                size="xs"
                variant="ghost"
                leftIcon={<PencilIcon size={12} />}
                onClick={() => setActiveModal("blog-section")}
                className="text-amber-500 hover:text-amber-600"
              >
                Edit Header
              </Button>
            </div>
          </div>

          {/* Miniature Blog Cards Grid Styled Exactly Like Web UI */}
          {articles.length === 0 ? (
            <div className="bg-white dark:bg-slate-900/60 rounded-3xl border border-slate-200 dark:border-slate-800 p-8 text-center">
              <p className="text-sm font-bold text-slate-800 dark:text-slate-200 mb-1">
                No blog articles created yet.
              </p>
              <p className="text-xs text-slate-400 mb-4">
                Click "Add Article" to create your first dynamic blog post.
              </p>
              <Button
                size="sm"
                variant="primary"
                leftIcon={<PlusIcon size={13} />}
                onClick={handleCreateArticle}
              >
                Create First Article
              </Button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3 items-stretch">
                          {articles.map((post, idx) => {
                            const cardTitle = post.title_dark
                              ? `${post.title_dark} ${post.title_light || ""}`.trim()
                              : post.title || "";
                            return (
                              <article
                                key={post._id || post.id || idx}
                                className="group bg-white dark:bg-[#101438] rounded-3xl border border-slate-200/90 dark:border-slate-800 overflow-hidden shadow-xs hover:shadow-xl hover:-translate-y-0.5 transition-all duration-300 flex flex-col justify-between"
                              >
                                <div>
                                  {/* Thumbnail Image with Category Badge Floating (Identical to Web UI) */}
                                  <div className="relative aspect-[22/10] w-full overflow-hidden bg-slate-100 dark:bg-slate-800">
                                    {post.bg_img ? (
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
                                    )}

                                    <div className="absolute top-3 left-3 z-10">
                                      <span className="inline-block px-3 py-1 rounded-full text-[11px] font-bold bg-[#1b1969]/90 text-amber-300 backdrop-blur-md shadow-xs border border-white/10">
                                        {post.category || "Rooftop Solar"}
                                      </span>
                                    </div>

                                      <div className="absolute top-3 right-3 z-10">
                                        <button
                                          type="button"
                                          onClick={(e) => {
                                            e.stopPropagation();
                                            handleToggleArticleStatus(post._id || post.id || post.slug_url);
                                          }}
                                          title={`Click to switch to ${post.status === "Published" ? "Draft" : "Published"}`}
                                          className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[10px] font-bold backdrop-blur-md shadow-xs transition-all cursor-pointer hover:scale-105 ${post.status === "Published"
                                            ? "bg-emerald-600/90 text-white hover:bg-emerald-700"
                                            : "bg-slate-700/90 text-slate-200 hover:bg-slate-800"
                                            }`}
                                        >
                                          <span
                                            className={`w-1.5 h-1.5 rounded-full ${post.status === "Published"
                                              ? "bg-emerald-200 animate-pulse"
                                              : "bg-slate-400"
                                              }`}
                                          />
                                          {post.status || "Published"}
                                        </button>
                                      </div>
                                    </div>

                                  {/* Card Content */}
                                  <div className="p-1 sm:p-2 pb-2">
                                    <div className="flex items-center gap-2 text-[10px] font-semibold text-slate-500">
                                      <span className="flex items-center gap-1">
                                        <CalendarIcon
                                          size={10}
                                          className="text-amber-500"
                                        />
                                        {post.date}
                                      </span>
                                      <span className="flex items-center gap-1">
                                        <ClockIcon size={13} className="text-slate-400" />
                                        {post.readTime || post.read_time || "5 min read"}
                                      </span>
                                    </div>

                                        <h3 className="text-xs sm:text-sm font-bold text-[#1b1969] dark:text-white leading-snug line-clamp-1 mb-1 group-hover:text-amber-600 transition-colors">
                                          {post.title_dark ? (
                                            <>
                                              <span>{post.title_dark} </span>
                                              <span className="text-amber-500">
                                                {post.title_light}
                                              </span>
                                            </>
                                          ) : (
                                            cardTitle
                                          )}
                                        </h3>

                                        {post.desc && (
                                          <p className="text-[11px] sm:text-xs text-slate-600 dark:text-slate-300 font-semibold leading-relaxed line-clamp-1 mb-3">
                                            {post.desc}
                                          </p>
                                        )}
                                      </div>
                                    </div>

                                  {/* Card Footer Matching Web UI */}
                                  <div className="p-2 sm:p-3 pt-1 border-t border-slate-100/80 dark:border-slate-800 flex items-center justify-between">
                                    <span className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                                      By {post.author || "Raysteeds"}
                                    </span>

                                    <div className="flex items-center gap-1.5">
                                      <Button
                                        size="xs"
                                        variant="outline"
                                        onClick={() => handleEditArticle(post)}
                                        title="Edit Article"
                                      >
                                        <PencilIcon size={13} className="mr-1" />
                                        Edit
                                      </Button>
                                      <Button
                                        size="xs"
                                        variant="ghost"
                                        className="text-slate-400 hover:text-rose-500 !p-1.5"
                                        onClick={() =>
                                          handleDeleteArticle(post._id || post.id)
                                        }
                                        title="Delete Article"
                                      >
                                        <Trash2Icon size={14} />
                                      </Button>
                                    </div>
                                  </div>
                              </article>
                          );
            })}
                        </div>
                      )}
                    </div>
                  </Accordion>

                  {/* Update Sequence Modal - Drag and drop to reorder all blog cards */}
                  <ReorderModal
                    isOpen={isSequenceModalOpen}
                    onClose={() => setIsSequenceModalOpen(false)}
                    title="Update Blog Cards Sequence"
                    isSaving={isSaving}
                    items={articles.map((b) => ({
                      id: b.id || b._id,
                      title: b.title || [b.title_dark, b.title_light].filter(Boolean).join(" "),
                      subtitle: b.category || "",
                      image: b.bg_img,
                    }))}
                    onSave={async (ordered) => handleUpdateBlogSequences(ordered)}
                  />

                  {/* Edit Section Heading Modal */}
                  <Modal
                    isOpen={activeModal === "blog-section"}
                    onClose={() => setActiveModal(null)}
                    title="Edit Blog Cards Section Header"
                    subtitle="Manage the heading, highlight, and description narrative for the articles section."
                    icon={BookOpenIcon}
                    footer={
                      <>
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => setActiveModal(null)}
                        >
                          Cancel
                        </Button>
                        <Button
                          variant="primary"
                          size="sm"
                          type="submit"
                          form="blog-section-form"
                          isLoading={isSaving}
                        >
                          Save Section Header
                        </Button>
                      </>
                    }
                  >
                    <Formik
                      initialValues={blogSection}
                      onSubmit={(values) => updateSectionHeader(values)}
                      enableReinitialize
                    >
                      {() => (
                        <Form id="blog-section-form" className="space-y-4 py-2">
                          <FormikInput
                            name="tag_title"
                            label="Section Tagline (e.g. Knowledge Base)"
                            placeholder="Knowledge Base"
                          />

                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                            <FormikInput
                              name="title_dark"
                              label="Title (Dark Text)"
                              placeholder="Featured Solar"
                              required
                            />
                            <FormikInput
                              name="title_light"
                              label="Title Highlight (Amber Text)"
                              placeholder="Articles & News"
                              required
                            />
                          </div>

                          <FormikInput
                            as="textarea"
                            rows={3}
                            name="desc"
                            label="Section Description"
                            placeholder="Browse our comprehensive library of technical guides, regulatory updates, and consumer advice."
                          />
                        </Form>
                      )}
                    </Formik>
                  </Modal>
                </>
              );
}
