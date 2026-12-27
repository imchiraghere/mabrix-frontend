import React, { useCallback, useEffect, useState } from "react";
import { Formik, Form } from "formik";
import { LanguagesIcon, CheckIcon } from "@animateicons/react/lucide";
import Accordion from "../accordion";
import Modal from "../modal";
import Button from "../button";
import { FormikInput } from "../input";
import IconSelector, { RenderIcon } from "../icon-selector";
import { getPage, updatePageSection } from "../../api/pages";
import { showToast } from "../../utils/toast";

/**
 * Generic "Labels & Icons" editor for a page. Every button text, heading, badge text and icon the website shows
 * that is not part of a page section or a record lives under `pages.sections.labels` of the page row.
 *
 * fields: [{ key, label, type: "text" | "textarea" | "icon", hint? }]
 */
export default function PageLabelsAccordion({
  pageKey,
  index,
  title = "Interface Labels, Buttons & Icons",
  subtitle = "Button texts, small headings, badge texts and icons used on the website for this page.",
  fields = [],
}) {
  const [labels, setLabels] = useState({});
  const [isOpen, setIsOpen] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const load = useCallback(async () => {
    try {
      const res = await getPage(pageKey);
      setLabels(res?.data?.labels || {});
    } catch {
      setLabels({});
    }
  }, [pageKey]);

  useEffect(() => {
    load();
  }, [load]);

  const handleSave = async (values) => {
    try {
      await updatePageSection({ page_key: pageKey, section: "labels", data: values });
      setLabels(values);
      setIsModalOpen(false);
      showToast({ title: "Changes Saved", message: "Labels and icons updated in database.", type: "success" });
    } catch (err) {
      showToast({
        title: "Save Failed",
        message: err?.response?.data?.error || "Could not save labels.",
        type: "error",
      });
    }
  };

  const initialValues = fields.reduce((acc, f) => ({ ...acc, [f.key]: labels[f.key] ?? "" }), {});

  return (
    <>
      <Accordion
        index={index}
        title={title}
        subtitle={subtitle}
        icon={LanguagesIcon}
        isOpen={isOpen}
        onToggle={() => setIsOpen((p) => !p)}
        onEdit={() => setIsModalOpen(true)}
        badge={`${fields.filter((f) => labels[f.key]).length}/${fields.length} set`}
      >
        <div className="bg-slate-50 dark:bg-[#0c102c] p-4 sm:p-5 rounded-2xl border border-slate-200/90 dark:border-slate-800 shadow-sm">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
            {fields.map((f) => (
              <div
                key={f.key}
                className="p-2.5 rounded-xl bg-white dark:bg-[#101438] border border-slate-200/80 dark:border-slate-800 space-y-1"
              >
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block truncate">
                  {f.label}
                </span>
                {f.type === "icon" ? (
                  <div className="h-6 flex items-center text-amber-500">
                    <RenderIcon name={labels[f.key]} size={16} />
                  </div>
                ) : (
                  <p className="text-xs font-semibold text-slate-800 dark:text-slate-100 line-clamp-2 break-words">
                    {labels[f.key]}
                  </p>
                )}
              </div>
            ))}
          </div>
        </div>
      </Accordion>

      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title={title}
        subtitle={subtitle}
        icon={LanguagesIcon}
        maxWidth="max-w-4xl"
      >
        <Formik initialValues={initialValues} enableReinitialize onSubmit={handleSave}>
          {({ isSubmitting }) => (
            <Form className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {fields.map((f) =>
                  f.type === "icon" ? (
                    <IconSelector key={f.key} name={f.key} label={f.label} />
                  ) : (
                    <FormikInput
                      key={f.key}
                      name={f.key}
                      label={f.label}
                      as={f.type === "textarea" ? "textarea" : undefined}
                      rows={f.type === "textarea" ? 2 : undefined}
                    />
                  )
                )}
              </div>

              <div className="pt-4 border-t border-slate-200 dark:border-slate-800 flex justify-end gap-2">
                <Button variant="outline" size="sm" onClick={() => setIsModalOpen(false)} disabled={isSubmitting}>
                  Cancel
                </Button>
                <Button variant="primary" size="sm" type="submit" leftIcon={<CheckIcon size={14} />} disabled={isSubmitting}>
                  Save Labels
                </Button>
              </div>
            </Form>
          )}
        </Formik>
      </Modal>
    </>
  );
}
