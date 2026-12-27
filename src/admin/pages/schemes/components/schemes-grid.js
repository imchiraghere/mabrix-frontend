import { useState } from "react";
import { Formik, Form } from "formik";
import Accordion from "../../../components/accordion";
import Modal from "../../../components/modal";
import Button from "../../../components/button";
import { FormikInput } from "../../../components/input";
import RenderImage from "../../../components/render-image";
import SectionHeading from "../../../components/section-heading";
import { usePageProvider } from "../provider";
import {
  FileTextIcon,
  PlusIcon,
  PencilIcon,
  Trash2Icon,
  CheckIcon,
  HashIcon,
} from "@animateicons/react/lucide";
import { buildSequenceUpdates } from "../../../components/sortable-grid";
import ReorderModal from "../../../components/reorder-modal";

const buildDrafts = (list) =>
  Array.isArray(list)
    ? list.map((s) => ({
      id: s.id,
      title: s.title,
      subtitle: s.slug_url ? `/schemes/${s.slug_url}` : "",
      image: s.cardImage || s.bannerImage || s.bg_img || s.bgImage,
    }))
    : [];

export default function SchemesGrid() {
  const {
    schemesSection,
    schemes,
    openAccordion,
    toggleAccordion,
    activeModal,
    setActiveModal,
    updateSectionHeader,
    handleOpenAddScheme,
    handleOpenEditScheme,
    handleDeleteScheme,
    handleBulkUpdateSequences,
    isSaving,
    isSectionActive,
    toggleSectionStatus,
  } = usePageProvider();

  const [isSequenceModalOpen, setIsSequenceModalOpen] = useState(false);

  const handleOpenSequenceModal = () => {
    setIsSequenceModalOpen(true);
  };

  const handleCloseSequenceModal = () => {
    setIsSequenceModalOpen(false);
  };

  return (
    <>
      <Accordion
        index={4}
        title="Schemes Catalog & Slug Detail Pages"
        subtitle={`Manage all ${schemes?.length || 0} industry verticals and their dedicated slug detail pages.`}
        icon={FileTextIcon}
        isOpen={openAccordion === "schemes-grid"}
        onToggle={() => toggleAccordion("schemes-grid")}
        onEdit={() => setActiveModal("schemes-section")}
        isActive={isSectionActive("schemes-grid")}
        onStatusToggle={() =>
          toggleSectionStatus("schemes-grid", "Schemes Catalog")
        }
        extraActions={
          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="sm"
              className="!text-xs !py-1 !px-2.5 sm:!px-3 sm:!py-1.5 font-bold"
              onClick={(e) => {
                e.stopPropagation();
                handleOpenSequenceModal();
              }}
              leftIcon={<HashIcon size={13} />}
              title="Update card sequence order for all schemes"
            >
              Update Sequence
            </Button>
            <Button
              variant="outline"
              size="sm"
              className="!text-xs !py-1 !px-2.5 sm:!px-3 sm:!py-1.5 font-bold"
              onClick={(e) => {
                e.stopPropagation();
                handleOpenAddScheme();
              }}
              leftIcon={<PlusIcon size={13} />}
            >
              Add Industry / Solution
            </Button>
          </div>
        }
      >
        <div className="space-y-6">
          {/* Section Heading Preview with pt-1 px-1 and full dark/light mode support */}
          <div className="pt-1 px-1 pb-4 flex flex-col sm:flex-row sm:items-end justify-between gap-3 border-b border-slate-200/90 dark:border-slate-800">
            <SectionHeading
              align="left"
              tag_title={schemesSection?.tag_title}
              title_dark={schemesSection?.title_dark}
              title_light={schemesSection?.title_light}
              desc={schemesSection?.desc}
              className="text-slate-900 dark:text-white"
              descClassName="text-slate-600 dark:text-slate-300 font-medium"
            />
            <Button
              variant="outline"
              size="xs"
              className="font-bold shrink-0 text-slate-800 dark:text-slate-200"
              leftIcon={<PencilIcon size={12} />}
              onClick={() => setActiveModal("schemes-section")}
            >
              Edit Section Header
            </Button>
          </div>

          {/* Schemes Cards List Grid - Only image, image tag, title, desc line-clamp-1, and 3 actions */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-start">
            {schemes.map((scheme, idx) => {
              const schemeId = scheme.id || scheme.slug_url;
              const displaySeq =
                scheme?.sequence !== undefined && scheme?.sequence !== null && scheme?.sequence !== ""
                  ? scheme.sequence
                  : scheme?.sort_order !== undefined && scheme?.sort_order !== null && scheme?.sort_order !== "" && scheme?.sort_order !== 0
                    ? scheme.sort_order
                    : idx + 1;

              const cardTag = scheme.badge || scheme.category;
              const displayDesc = scheme.shortDesc || scheme.desc || "";

              return (
                <div
                  key={schemeId}
                  className="group relative flex flex-col bg-white dark:bg-[#0c102c] rounded-2xl sm:rounded-3xl border border-slate-200/90 dark:border-slate-800 shadow-sm hover:shadow-md hover:border-amber-500/50 transition-all overflow-hidden h-full"
                >
                  {/* Top animated gradient line */}
                  <div className="h-1.5 w-full bg-gradient-to-r from-amber-400 via-yellow-500 to-amber-600" />

                  {/* Card Image Area with Single Tag and Single Count Badge */}
                  <div className="relative block h-48 sm:h-52 w-full overflow-hidden bg-slate-100 dark:bg-slate-900">
                    <RenderImage
                      fileKey={
                        scheme.cardImage ||
                        scheme.bannerImage ||
                        scheme.bg_img ||
                        scheme.bgImage
                      }
                      alt={scheme.title}
                      loading="lazy"
                      className="w-full h-full object-cover scale-100 group-hover:scale-105 transition-transform duration-700 ease-in-out"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/75 via-transparent to-slate-950/30" />

                    {/* Image Tag / Badge top-left */}
                    {cardTag && (
                      <div className="absolute top-3 left-3 z-10">
                        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-bold backdrop-blur-md bg-slate-950/75 text-amber-300 border border-white/15 shadow-sm">
                          <span className="w-1.5 h-1.5 rounded-full bg-amber-400" />
                          {cardTag}
                        </span>
                      </div>
                    )}

                    {/* Single Count Badge top-right with click to edit */}
                    <button
                      type="button"
                      onClick={handleOpenSequenceModal}
                      title={`Card Sequence #${displaySeq} - Click to update all sequences`}
                      className="absolute top-3 right-3 z-10 flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-black backdrop-blur-md bg-amber-400 hover:bg-amber-300 text-slate-950 shadow-md border border-amber-300 transition-all hover:scale-105 cursor-pointer"
                    >
                      <HashIcon size={11} className="text-slate-950" />
                      <span>#{displaySeq}</span>
                    </button>
                  </div>

                  {/* Card Body - Title & Desc Line Clamp 1 */}
                  <div className="p-4 sm:p-5 flex flex-col flex-1 justify-between gap-3 bg-gradient-to-b from-white to-slate-50/40 dark:from-[#0c102c] dark:to-[#070b24]">
                    <div className="space-y-1.5">
                      <h3
                        className="text-base sm:text-lg font-bold text-slate-900 dark:text-white leading-snug truncate group-hover:text-amber-600 dark:group-hover:text-amber-400 transition-colors"
                        title={scheme.title}
                      >
                        {scheme.title}
                      </h3>

                      {displayDesc && (
                        <p
                          className="text-slate-500 dark:text-slate-400 text-xs sm:text-sm font-medium leading-relaxed line-clamp-1"
                          title={displayDesc}
                        >
                          {displayDesc}
                        </p>
                      )}
                    </div>

                    {/* Action Bar: Edit Count, Edit Scheme, Delete */}
                    <div className="pt-3 border-t border-slate-100 dark:border-slate-800/80 flex items-center gap-2 mt-auto">
                      <Button
                        variant="outline"
                        size="xs"
                        className="flex-1 font-bold !text-xs !py-1.5 text-slate-800 dark:text-slate-200"
                        onClick={handleOpenSequenceModal}
                        leftIcon={<HashIcon size={12} />}
                        title="Drag & drop to reorder cards"
                      >
                        Reorder (#{displaySeq})
                      </Button>
                      <Button
                        variant="primary"
                        size="xs"
                        className="flex-1 font-bold !text-xs !py-1.5"
                        onClick={() => handleOpenEditScheme(scheme)}
                        leftIcon={<PencilIcon size={12} />}
                      >
                        Edit Scheme
                      </Button>
                      <Button
                        variant="delete"
                        size="xs"
                        className="font-bold !px-2.5 !py-1.5"
                        onClick={() => handleDeleteScheme(schemeId)}
                        title="Delete Scheme"
                      >
                        <Trash2Icon size={13} />
                      </Button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {schemes.length === 0 && (
            <div className="text-center py-12 rounded-2xl border border-dashed border-slate-300 dark:border-slate-800 text-xs font-bold text-slate-700 dark:text-slate-300">
              No industries found in database catalog.
            </div>
          )}
        </div>
      </Accordion>

      {/* Sequence Update Modal - Drag and drop to reorder all cards */}
      <ReorderModal
        isOpen={isSequenceModalOpen}
        onClose={handleCloseSequenceModal}
        items={buildDrafts(schemes)}
        isSaving={isSaving}
        title="Update Scheme Cards Sequence"
        onSave={async (ordered) => handleBulkUpdateSequences(buildSequenceUpdates(ordered))}
      />

      {/* Section Header Modal */}
      <Modal
        isOpen={activeModal === "schemes-section"}
        onClose={() => setActiveModal(null)}
        title="Edit Schemes Section Header"
        subtitle="Configure the header and description for the government schemes catalog grid."
        icon={FileTextIcon}
        maxWidth="max-w-4xl"
      >
        <Formik
          initialValues={schemesSection || {}}
          enableReinitialize
          onSubmit={(values) => updateSectionHeader(values)}
        >
          {() => (
            <Form className="space-y-4">
              <FormikInput
                name="tag_title"
                label="Section Tag Title"
                placeholder="e.g. Industries We Serve"
                required
              />

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <FormikInput
                  name="title_dark"
                  label="Title (Primary Dark)"
                  placeholder="e.g. Explore Our Approved"
                  required
                />
                <FormikInput
                  name="title_light"
                  label="Title (Amber Highlight)"
                  placeholder="e.g. Industries & Solutions"
                  required
                />
              </div>

              <FormikInput
                as="textarea"
                rows={3}
                name="desc"
                label="Section Description"
                placeholder="Enter description..."
                required
              />

              <div className="pt-4 border-t border-slate-200 dark:border-slate-800 flex justify-end gap-2">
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
                  leftIcon={<CheckIcon size={14} />}
                >
                  Save Section Header
                </Button>
              </div>
            </Form>
          )}
        </Formik>
      </Modal>
    </>
  );
}
