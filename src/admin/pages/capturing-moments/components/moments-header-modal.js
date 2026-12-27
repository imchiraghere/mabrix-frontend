import React from "react";
import { Formik, Form } from "formik";
import Modal from "../../../components/modal";
import Button from "../../../components/button";
import { FormikInput } from "../../../components/input";
import { usePageProvider } from "../provider";
import { getInitialMomentsHeader, HEADER } from "../helper";
import { SparklesIcon, CheckIcon } from "@animateicons/react/lucide";

const MomentsHeaderModal = () => {
  const {
    activeModal,
    setActiveModal,
    moments,
    updateMomentsHeader,
    isSaving,
  } = usePageProvider();

  const initialValues = getInitialMomentsHeader(moments);

  return (
    <Modal
      isOpen={activeModal === HEADER}
      onClose={() => setActiveModal(null)}
      title="Edit Moments Section Heading"
      subtitle="Update badge tag, dual-tone titles, and descriptive narrative for the photo & video gallery."
      icon={SparklesIcon}
      maxWidth="max-w-2xl"
      footer={
        <>
          <Button variant="outline" size="sm" onClick={() => setActiveModal(null)}>
            Cancel
          </Button>
          <Button
            variant="primary"
            size="sm"
            type="submit"
            form="moments-header-form"
            isLoading={isSaving}
            leftIcon={<CheckIcon size={14} />}
          >
            Save Heading Changes
          </Button>
        </>
      }
    >
      <Formik
        initialValues={initialValues}
        enableReinitialize
        onSubmit={(values) => updateMomentsHeader(values)}
      >
        {() => (
          <Form id="moments-header-form" className="space-y-4 py-2">
            <FormikInput
              name="tag_title"
              label="Tag Badge Title"
              placeholder="e.g. Moments & Milestones"
              required
            />

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <FormikInput
                name="title_dark"
                label="Heading (Primary Text)"
                placeholder="e.g. Life at Raysteeds &"
                required
              />
              <FormikInput
                name="title_light"
                label="Heading (Amber Highlight)"
                placeholder="e.g. On-Site Moments"
                required
              />
            </div>

            <FormikInput
              as="textarea"
              rows={3}
              name="desc"
              label="Section Description"
              placeholder="Enter section description..."
              required
            />
          </Form>
        )}
      </Formik>
    </Modal>
  );
};

export default MomentsHeaderModal;
