import PageHeader from "../../components/page-header";
import Button from "../../components/button";
import Accordion from "../../components/accordion";
import AccordionListSkeleton from "../../components/skeleton";
import {
  ExternalLinkIcon,
  MenuIcon,
  LayoutGridIcon,
  ShieldCheckIcon,
  FileTextIcon,
  GlobeIcon,
  MessageCircleIcon,
  LayersIcon,
  Trash2Icon,
  SquarePenIcon,
} from "@animateicons/react/lucide";
import withHOC from "../../utils/with-hoc";
import { PageProvider, usePageProvider } from "./provider";
import { useStore } from "../../utils/context";
import { WEBSITE_URL } from "../../utils/constant";

import PreviewHeader from "./components/preview-header";
import ModalEditHeader from "./components/modal-edit-header";

import PreviewFooter from "./components/preview-footer";
import ModalEditFooter from "./components/modal-edit-footer";

import PreviewLegal from "./components/preview-legal";
import ModalEditLegal from "./components/modal-edit-legal";
import PreviewSeo from "./components/preview-seo";
import ModalEditGlobalSeo from "./components/modal-edit-global-seo";
import PreviewWhatsApp from "./components/preview-whatsapp";
import ModalEditWhatsApp from "./components/modal-edit-whatsapp";
import PreviewCookieConsent from "./components/preview-cookie-consent";
import ModalEditCookieConsent from "./components/modal-edit-cookie-consent";
import { LEGAL_PAGES, getInitialLegalPage, getInitialWhatsApp } from "./helper";
import { getInitialCookieConsent } from "@/components/global/cookie-banner-designs";

const Settings = () => {
  const {
    brandSettings,
    activeModal,
    setActiveModal,
    updateSection,
    saveHeaderWithLogo,
    openAccordion,
    toggleAccordion,
    isSectionActive,
    toggleSectionStatus,
    saveGlobalSeo,
    isLoading,
    isSaving,
    legalPages,
    fetchLegalPages,
    saveLegalPage,
    toggleLegalPage,
    customPages,
    saveCustomPageItem,
    deleteCustomPageItem,
  } = usePageProvider();

  const { hasEdit, canEditSeo } = useStore();
  const canEditSettings = hasEdit("settings");
  const canEditGlobalSeo = canEditSettings || canEditSeo();
  const whatsApp = getInitialWhatsApp(brandSettings.socials?.floating_whatsapp);
  const cookieConsent = getInitialCookieConsent(brandSettings.socials?.cookie_consent);

  // The other keys of the socials column are kept.
  const saveWhatsApp = (widget) =>
    updateSection("socials", { ...(brandSettings.socials || {}), floating_whatsapp: widget });

  const saveCookieConsent = (consent) =>
    updateSection("socials", { ...(brandSettings.socials || {}), cookie_consent: consent });

  const renderLegalAccordion = (key, index, icon) => {
    const page = legalPages[key];
    const config = LEGAL_PAGES[key];
    const canEdit = canEditSettings && !page.isSaving;
    return (
      <Accordion
        index={index}
        title={config.label}
        subtitle={config.subtitle}
        icon={icon}
        isOpen={openAccordion === key}
        onToggle={() => toggleAccordion(key)}
        onEdit={canEdit ? () => setActiveModal(key) : undefined}
        canEdit={canEdit}
        isActive={page.doc?.sectionStatus?.page !== false}
        onStatusToggle={() => toggleLegalPage(key)}
        extraActions={
          <Button
            size="sm"
            variant="outline"
            className="!text-xs !py-1 !px-2.5 sm:!px-3 sm:!py-1.5"
            leftIcon={<ExternalLinkIcon size={13} />}
            onClick={() => window.open(`${WEBSITE_URL}${config.path}`, "_blank")}
          >
            View Page
          </Button>
        }
      >
        <PreviewLegal
          page={page}
          config={config}
          onRetry={fetchLegalPages}
        />
      </Accordion>
    );
  };

  return (
    <div className="flex flex-col gap-4 animate-fade-in-up pb-10">
      <PageHeader
        title="Website Header & Footer Settings CMS"
        description="Configure navbar brand logo, titles, dynamic navigation pages with subcategories, footer watermark, helplines, addresses, and quick directory links."
        rightActions={
          <div className="flex items-center gap-2 flex-wrap w-full sm:w-auto">
            {isSaving && (
              <span className="text-xs font-semibold text-amber-500 animate-pulse mr-2">
                Saving to database...
              </span>
            )}
            <Button
              variant="primary"
              size="xs"
              className="!text-[11px] sm:!text-xs"
              leftIcon={<ExternalLinkIcon size={13} />}
              onClick={() => window.open(WEBSITE_URL, "_blank")}
            >
              Live Website
            </Button>
          </div>
        }
      />

      {isLoading ? (
        <AccordionListSkeleton count={4} openIndex={1} bodyType="banner" />
      ) : (
        <div className="space-y-3">
          {/* Section 01: Website Header & Dynamic Navigation */}
          <Accordion
            index={1}
            title="Website Header, Navigation Menu & Helplines"
            subtitle="Navbar logo, brand title & tagline, helpline contacts, CTA quote button, and dynamic page navigation with nested subcategories/dropdowns."
            icon={MenuIcon}
            isOpen={openAccordion === "header"}
            onToggle={() => toggleAccordion("header")}
            onEdit={canEditSettings ? () => setActiveModal("header") : undefined}
            canEdit={canEditSettings}
            isActive={isSectionActive("header")}
            onStatusToggle={() =>
              toggleSectionStatus("header", "Header & Navigation")
            }
          >
            <PreviewHeader data={brandSettings.header} logo={brandSettings.logos?.headerLogo} />
          </Accordion>

          {/* Section 02: Website Footer, Watermark & Directory */}
          <Accordion
            index={2}
            title="Website Footer, Brand Watermark & Company Directory"
            subtitle="Footer logo, corporate about blurb, giant watermark text ('MABRIX'), corporate & warehouse addresses, quick links, and legal links."
            icon={LayoutGridIcon}
            isOpen={openAccordion === "footer"}
            onToggle={() => toggleAccordion("footer")}
            onEdit={canEditSettings ? () => setActiveModal("footer") : undefined}
            canEdit={canEditSettings}
            isActive={isSectionActive("footer")}
            onStatusToggle={() =>
              toggleSectionStatus("footer", "Footer & Watermark")
            }
          >
            <PreviewFooter data={brandSettings.footer} logo={brandSettings.logos?.footerLogo} />
          </Accordion>

          {/* Section 03: Privacy Policy page (/privacy-policy) */}
          {renderLegalAccordion("privacy-policy", 3, ShieldCheckIcon)}

          {/* Section 04: Terms of Service page (/terms-of-services) */}
          {renderLegalAccordion("terms-services", 4, FileTextIcon)}

          {/* Section 05: Global SEO, Crawling, Analytics, UTMs & Schema */}
          <Accordion
            index={5}
            title="Global SEO, Google Crawling, Analytics, UTMs & Schema"
            subtitle="Configure default meta tags, Search Console verification, dynamic sitemap.xml/robots.txt, GA4/GTM/Pixel IDs, UTM attribution, and LocalBusiness schema."
            icon={GlobeIcon}
            isOpen={openAccordion === "seo"}
            onToggle={() => toggleAccordion("seo")}
            onEdit={canEditGlobalSeo ? () => setActiveModal("seo") : undefined}
            canEdit={canEditGlobalSeo}
          >
            <PreviewSeo seoData={brandSettings.seo} companyData={brandSettings.company} />
          </Accordion>

          {/* Section 06: Floating WhatsApp chat button */}
          <Accordion
            index={6}
            title="Floating WhatsApp Chat Button"
            subtitle="Phone number, account name, avatar, welcome messages, and input placeholder of the WhatsApp button shown on every website page."
            icon={MessageCircleIcon}
            isOpen={openAccordion === "whatsapp"}
            onToggle={() => toggleAccordion("whatsapp")}
            onEdit={canEditSettings ? () => setActiveModal("whatsapp") : undefined}
            canEdit={canEditSettings}
            isActive={Boolean(whatsApp.phone_number) && whatsApp.is_active}
            onStatusToggle={
              canEditSettings && whatsApp.phone_number
                ? () => saveWhatsApp({ ...whatsApp, is_active: !whatsApp.is_active })
                : undefined
            }
          >
            <PreviewWhatsApp data={whatsApp} logo={brandSettings.logos?.headerLogo} />
          </Accordion>

          {/* Section 07: Cookie Consent Popover (All 10 Designs) */}
          <Accordion
            index={7}
            title="Cookie Consent Popover (10 Switchable Designs)"
            subtitle="Show/hide, switch between all 10 live designs, adjust position (Left, Center, Right, Full Bar), animation, and text."
            icon={ShieldCheckIcon}
            isOpen={openAccordion === "cookie-consent"}
            onToggle={() => toggleAccordion("cookie-consent")}
            onEdit={canEditSettings ? () => setActiveModal("cookie-consent") : undefined}
            canEdit={canEditSettings}
            isActive={cookieConsent.is_active}
            onStatusToggle={
              canEditSettings
                ? () => saveCookieConsent({ ...cookieConsent, is_active: !cookieConsent.is_active })
                : undefined
            }
          >
            <PreviewCookieConsent data={cookieConsent} />
          </Accordion>

          {/* Section 08: Custom Dynamic Navigation Pages */}
          <Accordion
            index={8}
            title="Custom Navigation Pages (Auto-Generated Routes)"
            subtitle="Pages automatically created when you add custom URLs (e.g. /chirag) in Header Navigation. Edit their banner, rich content, and SEO here."
            icon={LayersIcon}
            isOpen={openAccordion === "custom-pages"}
            onToggle={() => toggleAccordion("custom-pages")}
          >
            {customPages.length === 0 ? (
              <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-600 font-medium">
                No custom navigation pages yet. Add a new menu item in <strong>01. Website Header</strong> with a custom path (such as <code>/chirag</code>) and it will automatically appear here.
              </div>
            ) : (
              <div className="space-y-2.5">
                {customPages.map((cp) => (
                  <div
                    key={cp.slug}
                    className="flex flex-wrap items-center justify-between gap-3 p-3.5 rounded-xl bg-white border border-slate-200 shadow-2xs"
                  >
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-bold text-[#1b1969] truncate">{cp.title}</span>
                        <span className="px-2 py-0.5 rounded-full text-[11px] font-semibold bg-amber-50 text-amber-700 border border-amber-200">
                          /{cp.slug}
                        </span>
                      </div>
                      <p className="text-xs text-slate-500 mt-0.5 truncate">
                        {cp.seo?.meta_title || `${cp.title} | MABRIX Digital Connect`}
                      </p>
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      <Button
                        size="xs"
                        variant="outline"
                        leftIcon={<ExternalLinkIcon size={12} />}
                        onClick={() => window.open(`${WEBSITE_URL}/${cp.slug}`, "_blank")}
                      >
                        View
                      </Button>
                      {canEditSettings && (
                        <>
                          <Button
                            size="xs"
                            variant="primary"
                            leftIcon={<SquarePenIcon size={12} />}
                            onClick={() => setActiveModal(`custom:${cp.slug}`)}
                          >
                            Edit Page
                          </Button>
                          <Button
                            size="xs"
                            variant="outline"
                            className="!text-rose-600 !border-rose-200 hover:!bg-rose-50"
                            leftIcon={<Trash2Icon size={12} />}
                            onClick={() => deleteCustomPageItem(cp.slug)}
                          >
                            Delete
                          </Button>
                        </>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </Accordion>
        </div>
      )}

      {/* Edit Modals */}
      {activeModal === "header" && (
        <ModalEditHeader
          isOpen={true}
          data={brandSettings.header}
          logo={brandSettings.logos?.headerLogo}
          onSave={saveHeaderWithLogo}
          onClose={() => setActiveModal(null)}
        />
      )}

      {activeModal === "footer" && (
        <ModalEditFooter
          isOpen={true}
          data={brandSettings.footer}
          onSave={(updated) => updateSection("footer", updated)}
          onClose={() => setActiveModal(null)}
        />
      )}

      {(activeModal === "privacy-policy" || activeModal === "terms-services") && (
        <ModalEditLegal
          config={LEGAL_PAGES[activeModal]}
          doc={legalPages[activeModal]?.doc || getInitialLegalPage({})}
          isSaving={Boolean(legalPages[activeModal]?.isSaving)}
          onSave={(form) => saveLegalPage(activeModal, form)}
          onClose={() => setActiveModal(null)}
        />
      )}

      {activeModal === "whatsapp" && (
        <ModalEditWhatsApp
          data={brandSettings.socials?.floating_whatsapp}
          isSaving={isSaving}
          onSave={saveWhatsApp}
          onClose={() => setActiveModal(null)}
        />
      )}

      {activeModal === "cookie-consent" && (
        <ModalEditCookieConsent
          data={brandSettings.socials?.cookie_consent}
          isSaving={isSaving}
          onSave={saveCookieConsent}
          onClose={() => setActiveModal(null)}
        />
      )}

      {activeModal?.startsWith("custom:") && (() => {
        const slug = activeModal.replace(/^custom:/, "");
        const cp = customPages.find((item) => item.slug === slug);
        if (!cp) return null;
        return (
          <ModalEditLegal
            config={{
              pageKey: cp.slug,
              path: `/${cp.slug}`,
              label: cp.title,
              subtitle: `Banner, section heading, rich document, and SEO for /${cp.slug}.`,
            }}
            doc={getInitialLegalPage(cp)}
            isSaving={isSaving}
            onSave={(form) => saveCustomPageItem(cp.slug, form, cp.title)}
            onClose={() => setActiveModal(null)}
          />
        );
      })()}

      {activeModal === "seo" && (
        <ModalEditGlobalSeo
          isOpen={true}
          seoData={brandSettings.seo}
          companyData={brandSettings.company}
          isSaving={isSaving}
          onSave={saveGlobalSeo}
          onClose={() => setActiveModal(null)}
        />
      )}
    </div>
  );
};

export default withHOC(PageProvider, Settings);
