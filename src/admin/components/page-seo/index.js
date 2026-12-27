import React, { useState } from "react";
import Accordion from "../accordion";
import { SearchIcon } from "@animateicons/react/lucide";
import SeoPreview from "./preview";
import ModalEditPageSeo from "./modal-edit";

export default function PageSeoAccordion({
  index = 10,
  pageTitle = "Page",
  pagePath = "/",
  seoData = {},
  isOpen = false,
  onToggle,
  onSave,
  isActive = true,
  onStatusToggle,
  canEdit = true,
  defaultTitle,
  defaultDescription,
}) {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleSave = async (values) => {
    if (onSave) {
      await onSave(values);
    }
    setIsModalOpen(false);
  };

  return (
    <>
      <Accordion
        index={index}
        title={`${pageTitle} SEO & Google SERP Preview`}
        subtitle={`Configure search engine meta title, SERP description snippet, target keywords, and OpenGraph social share image for ${pagePath}.`}
        icon={SearchIcon}
        isOpen={isOpen}
        onToggle={onToggle}
        onEdit={canEdit ? () => setIsModalOpen(true) : undefined}
        canEdit={canEdit}
        isActive={isActive}
        onStatusToggle={onStatusToggle}
      >
        <SeoPreview
          seoData={seoData}
          pageTitle={pageTitle}
          pagePath={pagePath}
          defaultTitle={defaultTitle}
          defaultDescription={defaultDescription}
        />
      </Accordion>

      <ModalEditPageSeo
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSave={handleSave}
        pageTitle={pageTitle}
        pagePath={pagePath}
        seoData={seoData}
        defaultTitle={defaultTitle}
        defaultDescription={defaultDescription}
      />
    </>
  );
}

export { SeoPreview, ModalEditPageSeo };

