
import PageHeader from "../../components/page-header";
import Button from "../../components/button";
import { PlusIcon } from "@animateicons/react/lucide";
import withHOC from "../../utils/with-hoc";
import { PageProvider, usePageProvider } from "./provider";
import BlogBanner from "./components/blog-banner";
import BlogCardsSection from "./components/blog-cards-section";
import BlogCtaSection from "./components/blog-cta-section";
import BlogSidebarCta from "./components/blog-sidebar-cta";
import BlogDetailEditor from "./components/blog-detail-editor";
import AccordionListSkeleton from "../../components/skeleton";
import PageSeoAccordion from "../../components/page-seo";

const BlogsPage = () => {
  const {
    rawBlogsPage,
    isLoading,
    openAccordion,
    toggleAccordion,
    isSectionActive,
    toggleSectionStatus,
    updateSeo,
    activeModal,
    currentArticle,
    handleCreateArticle,
    handleCloseEditor,
    handleSaveArticle,
  } = usePageProvider();

  return (
    <div className="flex flex-col gap-4 animate-fade-in-up">
      <PageHeader
        title="Knowledge Base & Blog CMS"
        description="Live miniature previews for blog hero banner, articles list, bottom CTA banner, and sidebar consultation card."
        rightActions={
          <Button
            variant="primary"
            size="sm"
            leftIcon={<PlusIcon size={14} />}
            onClick={handleCreateArticle}
          >
            Add New Article
          </Button>
        }
      />

      {isLoading ? (
        <AccordionListSkeleton count={5} openIndex={1} bodyType="cards" bodyCount={6} />
      ) : (
        <div className="space-y-3">
          <PageSeoAccordion
            index={1}
            pageTitle="Blogs & Knowledge Base"
            pagePath="/blogs"
            seoData={rawBlogsPage?.seo}
            isOpen={openAccordion === "seo"}
            onToggle={() => toggleAccordion("seo")}
            onSave={(updatedSeo) => updateSeo(updatedSeo)}
            isActive={isSectionActive("seo")}
            onStatusToggle={() => toggleSectionStatus("seo", "Blogs SEO")}
            defaultTitle="Solar Energy Knowledge Base & Blog | MABRIX Digital Connect"
            defaultDescription="Read expert articles on solar energy, government schemes, net metering, and clean energy technology from MABRIX Digital Connect."
          />
          <BlogBanner />
          <BlogCardsSection />
          <BlogCtaSection />
          <BlogSidebarCta />
        </div>
      )}

      {activeModal === "blog-editor" && (
        <BlogDetailEditor
          article={currentArticle}
          onSave={handleSaveArticle}
          onCancel={handleCloseEditor}
        />
      )}
    </div>
  );
};

export default withHOC(PageProvider, BlogsPage);
