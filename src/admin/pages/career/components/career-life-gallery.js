import React from "react";
import { Formik, Form, FieldArray } from "formik";
import { CameraIcon, CheckIcon, PlusIcon, Trash2Icon } from "@animateicons/react/lucide";
import Accordion from "../../../components/accordion";
import Modal from "../../../components/modal";
import Button from "../../../components/button";
import Label from "../../../components/label";
import SectionHeading from "../../../components/section-heading";
import RenderImage from "../../../components/render-image";
import Toggle from "../../../components/toggle";
import { FormikInput } from "../../../components/input";
import MediaCardUploader from "../../../components/media-card-uploader";
import { usePageProvider } from "../provider";
import { CAREER_LIFE_GALLERY, getBlankLifeMedia } from "../helper";

const CareerLifeGallery = () => {
  const {
    lifeGallery,
    openAccordion,
    toggleAccordion,
    activeModal,
    setActiveModal,
    updateSection,
    isSectionActive,
    toggleSectionStatus,
    isSaving,
  } = usePageProvider();

  const media = lifeGallery.media || [];

  return (
    <>
      <Accordion
        index={4}
        title="Work Environment Gallery (Happy Team)"
        subtitle="Manage team photos and work environment videos shown in the mosaic gallery."
        icon={CameraIcon}
        isOpen={openAccordion === CAREER_LIFE_GALLERY}
        onToggle={() => toggleAccordion(CAREER_LIFE_GALLERY)}
        onEdit={() => setActiveModal(CAREER_LIFE_GALLERY)}
        isActive={isSectionActive(CAREER_LIFE_GALLERY)}
        onStatusToggle={() => toggleSectionStatus(CAREER_LIFE_GALLERY, "Work Environment Gallery")}
      >
        <div className="bg-[#f8fafc] dark:bg-[#0c102c] rounded-2xl border border-slate-200 dark:border-slate-800 p-4 sm:p-5 space-y-4">
          <SectionHeading
            tag_title={lifeGallery.tag_title}
            title_dark={lifeGallery.title_dark}
            title_light={lifeGallery.title_light}
            desc={lifeGallery.desc}
            align="center"
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {media.map((item, idx) => (
              <div
                key={item?.id || idx}
                className="rounded-xl overflow-hidden bg-slate-900 border border-slate-200 dark:border-slate-800 relative h-40"
              >
                <RenderImage
                  fileKey={item?.img || item?.video}
                  alt={item?.title || `Moment ${idx + 1}`}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-transparent to-transparent p-3 flex flex-col justify-end">
                  {item?.tag && <span className="text-[10px] font-bold text-amber-400">{item?.tag}</span>}
                  <h4 className="text-xs font-bold text-white line-clamp-1">{item?.title}</h4>
                </div>
              </div>
            ))}
          </div>

          <div className="rounded-xl bg-white dark:bg-[#10163b] border border-slate-200 dark:border-slate-800 p-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs">
            <span className="font-semibold text-slate-600 dark:text-slate-300">
              {lifeGallery?.cta_text}
            </span>
            <div className="flex items-center gap-2 shrink-0">
              {lifeGallery?.cta_link_text && (
                <span className="font-bold text-amber-500">
                  {lifeGallery?.cta_link_text} {lifeGallery?.cta_link ? `(${lifeGallery?.cta_link})` : ""}
                </span>
              )}
              <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${lifeGallery?.cta_visible !== false ? "bg-emerald-500/15 text-emerald-500" : "bg-slate-500/15 text-slate-400"}`}>
                {lifeGallery?.cta_visible !== false ? "Visible" : "Hidden"}
              </span>
            </div>
          </div>
        </div>
      </Accordion>

      <Modal
        isOpen={activeModal === CAREER_LIFE_GALLERY}
        onClose={() => setActiveModal(null)}
        title="Edit Work Environment Gallery"
        subtitle="Upload photos or videos for the Happy Team, Growing Together section."
        maxWidth="max-w-4xl"
      >
        <Formik
          initialValues={lifeGallery}
          enableReinitialize
          onSubmit={(values) => updateSection("life_gallery", values)}
        >
          {({ values, setFieldValue }) => (
            <Form className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <FormikInput name="tag_title" label="Tag Title" placeholder="Work Environment" />
                <FormikInput name="title_dark" label="Title (Primary)" placeholder="Happy Team," />
                <FormikInput name="title_light" label="Title (Highlighted)" placeholder="Growing Together" />
                <FormikInput name="desc" label="Description" />
              </div>

              <div className="rounded-xl border border-slate-200 dark:border-slate-800 p-4 bg-slate-50/70 dark:bg-[#0c102c] space-y-3">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
                    Bottom Gallery Link Bar
                  </span>
                  <Toggle name="cta_visible" label="Show on website" />
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <FormikInput name="cta_text" label="Prompt Text" placeholder="Want to see more site milestones..." />
                  <FormikInput name="cta_link_text" label="Link Text" placeholder="Explore All Captured Moments" />
                  <FormikInput name="cta_link" label="Link URL" placeholder="/capturing-moments" />
                </div>
              </div>

              <FieldArray name="media">
                {({ push, remove }) => (
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
                        Gallery Items ({values.media?.length || 0})
                      </span>
                      <Button
                        type="button"
                        size="sm"
                        variant="outline"
                        leftIcon={<PlusIcon size={14} />}
                        onClick={() => push(getBlankLifeMedia())}
                      >
                        Add Media
                      </Button>
                    </div>

                    <div className="space-y-3 max-h-[45vh] overflow-y-auto pr-1">
                      {(values.media || []).map((item, idx) => (
                        <div
                          key={item.id || idx}
                          className="rounded-xl border border-slate-200 dark:border-slate-800 p-4 bg-slate-50/70 dark:bg-[#0c102c] space-y-3"
                        >
                          <div className="flex items-center justify-between">
                            <span className="text-xs font-bold text-amber-500">Moment #{idx + 1}</span>
                            <button
                              type="button"
                              onClick={() => remove(idx)}
                              className="text-xs text-red-500 hover:text-red-600 font-semibold inline-flex items-center gap-1 cursor-pointer"
                            >
                              <Trash2Icon size={13} />
                              <span>Remove</span>
                            </button>
                          </div>

                          <div>
                            <Label text="Moment Media (Image or Video)" />
                            <MediaCardUploader
                              type="media"
                              value={item.img || item.video}
                              onUpload={(url) => setFieldValue(`media.${idx}.img`, url || "")}
                              onRemove={() => setFieldValue(`media.${idx}.img`, "")}
                              label="Photo or Video"
                              sublabel="Supports Image & Video"
                            />
                          </div>

                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                            <FormikInput name={`media.${idx}.tag`} label="Tag Badge" placeholder="Happy Team" />
                            <FormikInput name={`media.${idx}.title`} label="Title" placeholder="Growing Together..." />
                          </div>
                          <FormikInput name={`media.${idx}.caption`} label="Caption" />
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </FieldArray>

              <div className="flex justify-end gap-3 pt-2 border-t border-slate-200 dark:border-slate-800">
                <Button type="button" variant="outline" onClick={() => setActiveModal(null)}>
                  Cancel
                </Button>
                <Button type="submit" variant="primary" isLoading={isSaving} leftIcon={<CheckIcon size={15} />}>
                  Save Gallery
                </Button>
              </div>
            </Form>
          )}
        </Formik>
      </Modal>
    </>
  );
};

export default CareerLifeGallery;
