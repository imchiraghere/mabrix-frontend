import { Formik, Form } from "formik";
import Accordion from "../../../components/accordion";
import Modal from "../../../components/modal";
import Button from "../../../components/button";
import Label from "../../../components/label";
import Input, { FormikInput } from "../../../components/input";
import Select from "../../../components/select";
import { RenderIcon, FormikIconSelector } from "../../../components/icon-selector";
import RenderImage from "../../../components/render-image";
import MediaCardUploader from "../../../components/media-card-uploader";
import HeroGlobeVisual, {
  SERVICE_ICONS,
} from "@/components/home/hero-globe-visual";
import { usePageProvider } from "../provider";
import {
  getBlankDeliveryService,
  getInitialHeroBanner,
  HERO_BANNER,
} from "../helper";
import {
  SparklesIcon,
  CircleCheckIcon,
  ArrowRightIcon,
  SunIcon,
  LayersIcon,
  PlusIcon,
  Trash2Icon,
  XIcon,
  GlobeIcon,
} from "@animateicons/react/lucide";

const VISUAL_MODE_OPTIONS = [
  {
    value: "media",
    label: "Background Image / Video",
    description: "Use existing slide background photos or videos",
  },
  {
    value: "globe",
    label: "3D Circle Globe Animation",
    description: "Show rotating particle globe, delivery services & growth card",
  },
];

const GLOBE_PALETTE_OPTIONS = [
  {
    value: "gold",
    label: "MABRIX Gold (#ffbe18)",
    description: "Matches the navy & gold hero theme",
  },
  {
    value: "violet",
    label: "Electric Violet (#875BFF)",
    description: "Original purple/cobalt studio accent",
  },
];

const DELIVERY_ICON_OPTIONS = [
  { value: "search", label: "Search (SEO)", icon: SERVICE_ICONS.search },
  { value: "target", label: "Target (Ads / Performance)", icon: SERVICE_ICONS.target },
  { value: "layout", label: "Layout (Web & Design)", icon: SERVICE_ICONS.layout },
  { value: "share", label: "Share (Social Media)", icon: SERVICE_ICONS.share },
  { value: "code", label: "Code (Software & Apps)", icon: SERVICE_ICONS.code },
  { value: "trending", label: "Trending (Growth)", icon: SERVICE_ICONS.trending },
  { value: "zap", label: "Zap (Automation / Speed)", icon: SERVICE_ICONS.zap },
  { value: "globe", label: "Globe (Global Delivery)", icon: SERVICE_ICONS.globe },
];

const HeroBanner = () => {
  const {
    heroBanner,
    openAccordion,
    toggleAccordion,
    activeModal,
    setActiveModal,
    isSectionActive,
    toggleSectionStatus,
    activePreviewSlide,
    setActivePreviewSlide,
    activeEditSlide,
    setActiveEditSlide,
    activeModalTab,
    setActiveModalTab,
    handleAddHeroSlide,
    handleDeleteHeroSlide,
    handleHeroMediaUpload,
    handleHeroMediaRemove,
    handleHeroCheckAdd,
    handleHeroCheckRemove,
    handleHeroCheckChange,
    handleAddHeroStat,
    handleDeleteHeroStat,
    handleHeroBannerSubmit,
  } = usePageProvider();

  const heroData = heroBanner || getInitialHeroBanner();
  const slides = heroData?.slides || [];
  const currentSlide = slides[activePreviewSlide] || {};
  const statsList = heroData?.stats || [];
  const isGlobePreview = heroData?.visualMode === "globe";

  return (
    <>
      <Accordion
        index={2}
        title="Hero Banner Slides, Background & 3D Globe"
        subtitle={
          isGlobePreview
            ? "Active Mode: 3D Globe Animation with dynamic Delivery Services & Growth Benchmark cards."
            : "Active Mode: Background Image / Video slides with headline highlights and action buttons."
        }
        icon={SparklesIcon}
        isOpen={openAccordion === HERO_BANNER}
        onToggle={() => toggleAccordion(HERO_BANNER)}
        onEdit={() => setActiveModal(HERO_BANNER)}
        isActive={isSectionActive(HERO_BANNER)}
        onStatusToggle={() => toggleSectionStatus(HERO_BANNER, "Hero Banner")}
      >
        {slides.length > 0 ? (
          <div className="relative rounded-2xl overflow-hidden border border-slate-800 shadow-xl bg-[#0c1033] text-white">
            {isGlobePreview ? (
              <div className="absolute inset-0 bg-gradient-to-br from-[#0c1033] via-[#101640] to-[#1a2260]" />
            ) : (
              <>
                <div className="absolute inset-0 overflow-hidden">
                  <RenderImage
                    fileKey={currentSlide.bg_img}
                    alt="Hero Background Preview"
                    className="w-full h-full object-cover object-[center_top]"
                    autoPlay
                    muted
                    loop
                    playsInline
                    fallback={
                      <div className="w-full h-full bg-gradient-to-br from-[#0c1033] via-[#101438] to-[#1c2269]" />
                    }
                  />
                </div>
                <div className="absolute inset-0 z-[1] pointer-events-none bg-gradient-to-b from-[#0c1033]/90 via-[#0c1033]/65 to-[#0c1033]/95 sm:bg-gradient-to-r sm:from-[#0c1033]/95 sm:via-[#0c1033]/60 sm:via-[50%] sm:to-transparent" />
              </>
            )}

            <div className="absolute inset-x-0 bottom-0 h-28 z-[1] pointer-events-none bg-gradient-to-t from-[#0c1033] via-[#0c1033]/40 to-transparent" />
            <div className="absolute -top-20 -right-16 w-64 h-64 rounded-full bg-[#ffbe18]/15 blur-3xl pointer-events-none z-[1]" />

            <div className="relative z-10 p-4 sm:p-6 flex flex-col justify-between min-h-[340px] gap-5">
              <div className={isGlobePreview ? "grid grid-cols-1 lg:grid-cols-12 gap-5 items-center" : ""}>
                <div className={`${isGlobePreview ? "lg:col-span-7" : "max-w-2xl"} flex flex-col items-start gap-2.5`}>
                {currentSlide.badge && (
                  <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#ffbe18]/10 border border-[#ffbe18]/40 text-[#ffbe18] text-[11px] font-semibold backdrop-blur-md">
                    <span className="relative flex h-2 w-2">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#ffbe18] opacity-70" />
                      <span className="relative inline-flex rounded-full h-2 w-2 bg-[#ffbe18]" />
                    </span>
                    <span>{currentSlide.badge}</span>
                    <SparklesIcon size={12} />
                  </div>
                )}

                <h1 className="text-base sm:text-2xl font-bold tracking-tight text-white leading-tight">
                  <span>{currentSlide.headlinePrefix}</span>{" "}
                  <span className="text-[#ffbe18]">{currentSlide.headlineHighlight}</span>
                </h1>

                <p className="text-xs sm:text-sm text-slate-200 leading-relaxed max-w-xl line-clamp-2">
                  {currentSlide.description}
                </p>

                <div className="flex flex-wrap items-center gap-2.5 pt-1">
                  {currentSlide.ctaPrimary && (
                    <div className="inline-flex items-center gap-2 rounded-full bg-[#ffbe18] text-[#0c1033] font-bold text-xs pl-3.5 pr-1.5 py-1.5 shadow-[0_4px_16px_rgba(255,190,24,0.35)]">
                      <span>{currentSlide.ctaPrimary}</span>
                      <span className="w-5 h-5 rounded-full bg-[#0c1033] text-[#ffbe18] flex items-center justify-center">
                        <ArrowRightIcon size={12} />
                      </span>
                    </div>
                  )}

                  {currentSlide.ctaSecondary && (
                    <span className="text-white font-semibold text-xs underline decoration-white/40 underline-offset-4">
                      {currentSlide.ctaSecondary}
                    </span>
                  )}
                </div>

                {Array.isArray(currentSlide.features) && currentSlide.features.filter(Boolean).length > 0 && (
                  <ul className="flex flex-wrap gap-x-4 sm:gap-x-5 gap-y-1.5 border-t border-white/15 w-full max-w-xl pt-2 text-[11px] sm:text-xs font-medium text-slate-100">
                    {currentSlide.features
                      .filter(Boolean)
                      .slice(0, 4)
                      .map((point, idx) => (
                        <li key={idx} className="flex items-center gap-1.5">
                          <CircleCheckIcon
                            size={14}
                            className="text-[#ffbe18] shrink-0"
                          />
                          <span>{point}</span>
                        </li>
                      ))}
                  </ul>
                )}
                </div>

                {isGlobePreview && (
                  <div className="lg:col-span-5 flex items-center justify-center">
                    <HeroGlobeVisual config={heroData?.globeConfig} compact />
                  </div>
                )}
              </div>

              <div className="space-y-2.5 pt-1">
                {slides.length > 1 && (
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      {slides.map((s, idx) => {
                        const isActive = activePreviewSlide === idx;
                        return (
                          <button
                            key={s.id || idx}
                            type="button"
                            onClick={() => setActivePreviewSlide(idx)}
                            className="group flex items-center gap-1.5 cursor-pointer text-left"
                          >
                            <span
                              className={`h-1.5 rounded-full transition-all duration-300 ${isActive
                                ? "w-8 bg-[#ffbe18]"
                                : "w-2.5 bg-white/30 hover:bg-white/60"
                                }`}
                            />
                            <span
                              className={`text-[10px] font-semibold hidden md:inline truncate max-w-[120px] transition-colors ${isActive
                                ? "text-[#ffbe18]"
                                : "text-white/50 group-hover:text-white/80"
                                }`}
                            >
                              Slide #{idx + 1}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                    <span className="text-[10px] font-semibold tabular-nums text-slate-300">
                      {String(activePreviewSlide + 1).padStart(2, "0")} /{" "}
                      {String(slides.length).padStart(2, "0")}
                    </span>
                  </div>
                )}

                {statsList.length > 0 && (
                  <div className="grid grid-cols-2 lg:grid-cols-4 rounded-xl bg-[#0c1033]/70 backdrop-blur-xl border border-white/12 divide-white/10 divide-x divide-y lg:divide-y-0 overflow-hidden">
                    {statsList.map((s, idx) => (
                      <div
                        key={s.id || idx}
                        className="flex items-center gap-2 px-3 py-2"
                      >
                        <RenderIcon
                          name={s.icon}
                          size={16}
                          fallback={SunIcon}
                          className="text-[#ffbe18] shrink-0"
                        />
                        <div className="min-w-0 leading-tight">
                          <p className="text-xs font-bold text-white tracking-tight">
                            {s.value}
                          </p>
                          <p className="text-[10px] text-slate-300 truncate">
                            {s.label}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        ) : (
          <div className="rounded-2xl border border-dashed border-slate-300 dark:border-slate-800 p-8 text-center bg-slate-50 dark:bg-slate-900/40">
            <SparklesIcon size={28} className="mx-auto text-amber-500 mb-2 opacity-80" />
            <h4 className="text-sm font-semibold text-slate-800 dark:text-slate-200">No slides configured</h4>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 mb-4">Click below to add slides and counters to this hero banner.</p>
            <Button
              type="button"
              size="sm"
              variant="outline"
              leftIcon={<PlusIcon size={14} />}
              onClick={() => setActiveModal("hero-banner")}
            >
              Configure Hero Banner
            </Button>
          </div>
        )}
      </Accordion>

      <Modal
        isOpen={activeModal === HERO_BANNER}
        onClose={() => setActiveModal(null)}
        title="Edit Hero Banner & Slider Content"
        subtitle="Manage slides, background images/videos, action buttons, headline copy, and live counter cards."
        icon={SparklesIcon}
      >
        <Formik
          initialValues={heroData}
          onSubmit={handleHeroBannerSubmit}
          enableReinitialize
        >
          {({ values, setFieldValue, isSubmitting }) => {
            const currentSlides = values.slides || [];
            const safeEditIndex = Math.min(
              activeEditSlide,
              Math.max(0, currentSlides.length - 1)
            );
            const activeSlideObj = currentSlides[safeEditIndex] || currentSlides[0];

            const currentMedia = activeSlideObj?.bg_video || activeSlideObj?.bg_img || "";

            return (
              <Form className="flex-1 flex flex-col justify-between space-y-4">
                <div className="flex flex-wrap items-center gap-2 border-b border-slate-200 dark:border-slate-800 pb-2.5">
                  <Button
                    type="button"
                    size="sm"
                    variant={activeModalTab === "slides" ? "primary" : "ghost"}
                    leftIcon={<LayersIcon size={14} />}
                    onClick={() => setActiveModalTab("slides")}
                  >
                    Carousel Slides ({currentSlides.length})
                  </Button>

                  <Button
                    type="button"
                    size="sm"
                    variant={activeModalTab === "globe" ? "primary" : "ghost"}
                    leftIcon={<GlobeIcon size={14} />}
                    onClick={() => setActiveModalTab("globe")}
                  >
                    Globe & Services
                  </Button>

                  <Button
                    type="button"
                    size="sm"
                    variant={activeModalTab === "stats" ? "primary" : "ghost"}
                    leftIcon={<SunIcon size={14} />}
                    onClick={() => setActiveModalTab("stats")}
                  >
                    Stats Counters ({values.stats?.length || 0})
                  </Button>
                </div>

                {activeModalTab === "slides" && (
                  <div className="space-y-4 flex-1">
                    <div className="flex flex-wrap items-center justify-between gap-2 p-2 bg-slate-100 dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800">
                      <div className="flex items-center gap-1.5 overflow-x-auto">
                        {currentSlides.map((_, idx) => (
                          <Button
                            key={idx}
                            size="sm"
                            variant={safeEditIndex === idx ? "primary" : "ghost"}
                            onClick={() => setActiveEditSlide(idx)}
                            className="!py-1 !px-2.5 !text-xs font-semibold"
                          >
                            Slide #{idx + 1}
                          </Button>
                        ))}

                        <Button
                          type="button"
                          size="sm"
                          variant="outline"
                          onClick={() => handleAddHeroSlide(setFieldValue, currentSlides)}
                          leftIcon={<PlusIcon size={13} />}
                          className="!py-1 !px-2.5 !text-xs font-semibold border-dashed"
                        >
                          Add Slide
                        </Button>
                      </div>

                      {currentSlides.length > 1 && (
                        <Button
                          type="button"
                          size="xs"
                          variant="danger"
                          leftIcon={<Trash2Icon size={13} />}
                          onClick={() =>
                            handleDeleteHeroSlide(
                              setFieldValue,
                              currentSlides,
                              safeEditIndex
                            )
                          }
                        >
                          Delete Slide #{safeEditIndex + 1}
                        </Button>
                      )}
                    </div>

                    {activeSlideObj ? (
                      <div
                        key={safeEditIndex}
                        className="space-y-4 animate-in fade-in duration-200"
                      >
                        <FormikInput
                          name={`slides.${safeEditIndex}.badge`}
                          label="Badge / Tag Title (Top Pill)"
                          placeholder="e.g. Solar EPC company in Dehradun"
                        />

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                          <FormikInput
                            name={`slides.${safeEditIndex}.headlinePrefix`}
                            label="Headline Prefix"
                            placeholder="e.g. Clean solar power for your "
                          />
                          <FormikInput
                            name={`slides.${safeEditIndex}.headlineHighlight`}
                            label="Headline Highlight (Amber Highlight)"
                            placeholder="e.g. home, business and industry"
                          />
                        </div>

                        <FormikInput
                          as="textarea"
                          rows={2}
                          name={`slides.${safeEditIndex}.description`}
                          label="Description Narrative"
                          placeholder="We design, build and commission rooftop solar plants..."
                        />

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                          <FormikInput
                            name={`slides.${safeEditIndex}.ctaPrimary`}
                            label="Primary Button Text (ctaPrimary)"
                            placeholder="e.g. Book a free site visit"
                          />
                          <FormikInput
                            name={`slides.${safeEditIndex}.ctaPrimaryLink`}
                            label="Primary Button Link (ctaPrimaryLink)"
                            placeholder="e.g. #contact or /contact"
                          />
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                          <FormikInput
                            name={`slides.${safeEditIndex}.ctaSecondary`}
                            label="Secondary Button Text (ctaSecondary)"
                            placeholder="e.g. Explore solar plants"
                          />
                          <FormikInput
                            name={`slides.${safeEditIndex}.ctaSecondaryLink`}
                            label="Secondary Button Link (ctaSecondaryLink)"
                            placeholder="e.g. #products or /products"
                          />
                        </div>

                        <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 space-y-3">
                          <div className="flex items-center justify-between">
                            <Label label="Key Features / Bullets (features)" />
                            <Button
                              type="button"
                              variant="ghost"
                              size="xs"
                              leftIcon={<PlusIcon size={12} />}
                              onClick={() =>
                                handleHeroCheckAdd(
                                  setFieldValue,
                                  safeEditIndex,
                                  activeSlideObj.features || []
                                )
                              }
                              className="text-amber-500 hover:text-amber-600"
                            >
                              Add Point
                            </Button>
                          </div>

                          <div className="space-y-2">
                            {(activeSlideObj.features || [""]).map(
                              (featureVal, checkIdx) => (
                                <div
                                  key={checkIdx}
                                  className="flex items-center gap-2"
                                >
                                  <CircleCheckIcon
                                    size={16}
                                    className="text-amber-500 shrink-0"
                                  />
                                  <Input
                                    value={featureVal}
                                    onChange={(e) =>
                                      handleHeroCheckChange(
                                        setFieldValue,
                                        safeEditIndex,
                                        activeSlideObj.features || [],
                                        checkIdx,
                                        e.target.value
                                      )
                                    }
                                    placeholder="e.g. Govt-approved vendor"
                                    className="!py-1.5 !text-xs font-medium"
                                    wrapperClassName="flex-1"
                                  />
                                  <Button
                                    type="button"
                                    variant="ghost"
                                    size="icon"
                                    onClick={() =>
                                      handleHeroCheckRemove(
                                        setFieldValue,
                                        safeEditIndex,
                                        activeSlideObj.features || [],
                                        checkIdx
                                      )
                                    }
                                    className="text-slate-400 hover:text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-950/30 w-7 h-7 p-0"
                                  >
                                    <XIcon size={14} />
                                  </Button>
                                </div>
                              )
                            )}
                          </div>
                        </div>

                        <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 space-y-3">
                          <div>
                            <Label label="Slide Background Media (Upload either Image or Video)" />
                            <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
                              In this you can upload anything video or image both.
                            </p>
                          </div>

                          <div className="w-full max-w-sm pt-1">
                            <MediaCardUploader
                              type="media"
                              label="Slide Background Media"
                              sublabel="Upload either Image or Video"
                              value={currentMedia}
                              isActive={Boolean(currentMedia)}
                              onUpload={(dataUrl) =>
                                handleHeroMediaUpload(setFieldValue, safeEditIndex, dataUrl)
                              }
                              onRemove={() =>
                                handleHeroMediaRemove(setFieldValue, safeEditIndex)
                              }
                            />
                          </div>
                        </div>
                      </div>
                    ) : (
                      <div className="p-8 text-center border border-dashed border-slate-300 dark:border-slate-800 rounded-xl bg-slate-50 dark:bg-slate-900/40">
                        <SparklesIcon size={24} className="mx-auto text-amber-500 mb-2 opacity-80" />
                        <p className="text-sm font-medium text-slate-700 dark:text-slate-300">No slides configured</p>
                        <p className="text-xs text-slate-500 mt-1 mb-3">Add a slide to display in this hero carousel.</p>
                        <Button
                          type="button"
                          size="sm"
                          variant="primary"
                          onClick={() => handleAddHeroSlide(setFieldValue, currentSlides)}
                          leftIcon={<PlusIcon size={13} />}
                        >
                          Add Slide
                        </Button>
                      </div>
                    )}
                  </div>
                )}

                {activeModalTab === "globe" && (
                  <div className="space-y-4 flex-1">
                    {/* Visual Mode & Globe Appearance */}
                    <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 space-y-3.5">
                      <div>
                        <h4 className="text-sm font-semibold text-slate-900 dark:text-white">
                          Hero Right-Side Visual Mode
                        </h4>
                        <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                          Switch between existing background images/videos and the interactive 3D circle globe animation.
                        </p>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <Select
                          label="Display Mode"
                          value={values.visualMode || "media"}
                          onChange={(val) => setFieldValue("visualMode", val)}
                          options={VISUAL_MODE_OPTIONS}
                          size="sm"
                        />

                        <Select
                          label="Globe Color Palette"
                          value={values.globeConfig?.palette || "gold"}
                          onChange={(val) => setFieldValue("globeConfig.palette", val)}
                          options={GLOBE_PALETTE_OPTIONS}
                          size="sm"
                        />
                      </div>

                      <label className="inline-flex items-center gap-2 text-xs font-medium text-slate-700 dark:text-slate-300 cursor-pointer select-none pt-1">
                        <input
                          type="checkbox"
                          checked={values.globeConfig?.autoRotate !== false}
                          onChange={(e) =>
                            setFieldValue("globeConfig.autoRotate", e.target.checked)
                          }
                          className="rounded border-slate-300 text-amber-500 focus:ring-amber-500 cursor-pointer"
                        />
                        <span>Enable automatic rotation for the globe & orbital rings</span>
                      </label>
                    </div>

                    {/* Dynamic Growth Benchmark Card */}
                    <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 space-y-3">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div>
                          <h4 className="text-sm font-semibold text-slate-900 dark:text-white">
                            Growth Benchmark Card (Bottom-Right)
                          </h4>
                          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                            Dynamically control the floating growth metric card shown beside the globe.
                          </p>
                        </div>

                        <label className="inline-flex items-center gap-2 text-xs font-semibold text-slate-700 dark:text-slate-300 cursor-pointer select-none">
                          <input
                            type="checkbox"
                            checked={values.globeConfig?.showGrowthCard !== false}
                            onChange={(e) =>
                              setFieldValue("globeConfig.showGrowthCard", e.target.checked)
                            }
                            className="rounded border-slate-300 text-amber-500 focus:ring-amber-500 cursor-pointer"
                          />
                          <span>Show Card</span>
                        </label>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                        <Input
                          label="Card Label"
                          value={values.globeConfig?.growthLabel || ""}
                          onChange={(e) =>
                            setFieldValue("globeConfig.growthLabel", e.target.value)
                          }
                          placeholder="e.g. Growth Benchmark"
                          className="!py-1.5 !text-xs font-medium"
                        />
                        <Input
                          label="Metric Value"
                          value={values.globeConfig?.growthValue || ""}
                          onChange={(e) =>
                            setFieldValue("globeConfig.growthValue", e.target.value)
                          }
                          placeholder="e.g. Avg. 4.2x ROAS"
                          className="!py-1.5 !text-xs font-medium"
                        />
                        <Input
                          label="Optional Subtext"
                          value={values.globeConfig?.growthSubtext || ""}
                          onChange={(e) =>
                            setFieldValue("globeConfig.growthSubtext", e.target.value)
                          }
                          placeholder="e.g. Verified Q1–Q4 campaigns"
                          className="!py-1.5 !text-xs font-medium"
                        />
                      </div>
                    </div>

                    {/* Dynamic Delivery Services Card */}
                    <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 space-y-3.5">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div>
                          <h4 className="text-sm font-semibold text-slate-900 dark:text-white">
                            Delivery Services Card (Top-Left Cycling Card)
                          </h4>
                          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                            Add your services and toggle which ones rotate smoothly beside the globe.
                          </p>
                        </div>

                        <div className="flex items-center gap-3">
                          <label className="inline-flex items-center gap-2 text-xs font-semibold text-slate-700 dark:text-slate-300 cursor-pointer select-none">
                            <input
                              type="checkbox"
                              checked={values.globeConfig?.showDeliveryCard !== false}
                              onChange={(e) =>
                                setFieldValue("globeConfig.showDeliveryCard", e.target.checked)
                              }
                              className="rounded border-slate-300 text-amber-500 focus:ring-amber-500 cursor-pointer"
                            />
                            <span>Show Card</span>
                          </label>

                          <Button
                            type="button"
                            size="xs"
                            variant="outline"
                            leftIcon={<PlusIcon size={12} />}
                            onClick={() => {
                              const current = values.globeConfig?.deliveryServices || [];
                              setFieldValue("globeConfig.deliveryServices", [
                                ...current,
                                getBlankDeliveryService(),
                              ]);
                            }}
                          >
                            Add Service
                          </Button>
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <Input
                          label="Top Label"
                          value={values.globeConfig?.deliveryLabel || ""}
                          onChange={(e) =>
                            setFieldValue("globeConfig.deliveryLabel", e.target.value)
                          }
                          placeholder="e.g. Delivery Service"
                          className="!py-1.5 !text-xs font-medium"
                        />
                        <Input
                          label="Rotation Speed (ms)"
                          type="number"
                          min={1500}
                          max={10000}
                          step={200}
                          value={values.globeConfig?.cycleIntervalMs ?? 2800}
                          onChange={(e) =>
                            setFieldValue(
                              "globeConfig.cycleIntervalMs",
                              Number(e.target.value) || 2800
                            )
                          }
                          placeholder="2800"
                          className="!py-1.5 !text-xs font-medium"
                        />
                      </div>

                      <div className="space-y-2.5 pt-1">
                        {(values.globeConfig?.deliveryServices || []).map((srv, srvIdx) => (
                          <div
                            key={srv.id || srvIdx}
                            className={`p-3 rounded-xl border transition-colors space-y-2.5 ${
                              srv.isActive !== false
                                ? "bg-white dark:bg-slate-950/60 border-slate-200 dark:border-slate-800"
                                : "bg-slate-100/70 dark:bg-slate-900/30 border-dashed border-slate-300 dark:border-slate-800 opacity-75"
                            }`}
                          >
                            <div className="flex items-center justify-between gap-2">
                              <div className="flex items-center gap-2.5">
                                <span className="text-xs font-bold text-amber-500">
                                  Service #{srvIdx + 1}
                                </span>
                                <label className="inline-flex items-center gap-1.5 text-[11px] font-medium text-slate-600 dark:text-slate-400 cursor-pointer select-none">
                                  <input
                                    type="checkbox"
                                    checked={srv.isActive !== false}
                                    onChange={(e) =>
                                      setFieldValue(
                                        `globeConfig.deliveryServices.${srvIdx}.isActive`,
                                        e.target.checked
                                      )
                                    }
                                    className="rounded border-slate-300 text-amber-500 focus:ring-amber-500 cursor-pointer"
                                  />
                                  <span>{srv.isActive !== false ? "Visible" : "Hidden"}</span>
                                </label>
                              </div>

                              {(values.globeConfig?.deliveryServices || []).length > 1 && (
                                <Button
                                  type="button"
                                  variant="ghost"
                                  size="icon"
                                  onClick={() => {
                                    const next = (
                                      values.globeConfig?.deliveryServices || []
                                    ).filter((_, i) => i !== srvIdx);
                                    setFieldValue("globeConfig.deliveryServices", next);
                                  }}
                                  className="text-slate-400 hover:text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-950/30 w-6 h-6 p-0"
                                >
                                  <Trash2Icon size={13} />
                                </Button>
                              )}
                            </div>

                            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                              <Input
                                label="Service Title"
                                value={srv.title || ""}
                                onChange={(e) =>
                                  setFieldValue(
                                    `globeConfig.deliveryServices.${srvIdx}.title`,
                                    e.target.value
                                  )
                                }
                                placeholder="e.g. SEO & Technical Growth"
                                className="!py-1.5 !text-xs font-medium"
                              />
                              <Input
                                label="Short Subtitle"
                                value={srv.subtitle || ""}
                                onChange={(e) =>
                                  setFieldValue(
                                    `globeConfig.deliveryServices.${srvIdx}.subtitle`,
                                    e.target.value
                                  )
                                }
                                placeholder="e.g. Organic Rankings & Traffic"
                                className="!py-1.5 !text-xs font-medium"
                              />
                              <Select
                                label="Icon"
                                value={srv.icon || "search"}
                                onChange={(val) =>
                                  setFieldValue(
                                    `globeConfig.deliveryServices.${srvIdx}.icon`,
                                    val
                                  )
                                }
                                options={DELIVERY_ICON_OPTIONS}
                                size="sm"
                              />
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                )}

                {activeModalTab === "stats" && (
                  <div className="space-y-4 flex-1">
                    <div className="flex items-center justify-between pb-1">
                      <div>
                        <h4 className="text-sm font-semibold text-slate-900 dark:text-white">
                          Live Stats Counters Array (Value & Label)
                        </h4>
                        <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                          Cards shown below the hero carousel in a 4-column glass container.
                        </p>
                      </div>

                      <Button
                        type="button"
                        size="sm"
                        variant="outline"
                        leftIcon={<PlusIcon size={13} />}
                        onClick={() => handleAddHeroStat(setFieldValue, values.stats || [])}
                        className="!py-1 !px-2.5 !text-xs font-semibold"
                      >
                        Add Counter Card
                      </Button>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                      {(values.stats || []).map((stat, statIdx) => (
                        <div
                          key={stat.id || statIdx}
                          className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 space-y-3 relative group"
                        >
                          <div className="flex items-center justify-between">
                            <span className="text-xs font-bold text-amber-500">
                              Counter #{statIdx + 1}
                            </span>
                            {values.stats.length > 1 && (
                              <Button
                                type="button"
                                variant="ghost"
                                size="icon"
                                onClick={() =>
                                  handleDeleteHeroStat(
                                    setFieldValue,
                                    values.stats,
                                    statIdx
                                  )
                                }
                                className="text-slate-400 hover:text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-950/30 w-6 h-6 p-0"
                              >
                                <XIcon size={14} />
                              </Button>
                            )}
                          </div>

                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                            <Input
                              label="Stat Metric Value"
                              value={stat.value || ""}
                              onChange={(e) =>
                                setFieldValue(`stats.${statIdx}.value`, e.target.value)
                              }
                              placeholder="e.g. 15+ MW"
                              className="!py-1.5 !text-xs font-medium"
                            />

                            <FormikIconSelector
                              name={`stats.${statIdx}.icon`}
                              label="Icon Graphic"
                              placeholder="Select Stat Icon"
                              modalTitle="Select Metric Icon"
                            />
                          </div>

                          <Input
                            label="Stat Description / Label"
                            value={stat.label || ""}
                            onChange={(e) =>
                              setFieldValue(`stats.${statIdx}.label`, e.target.value)
                            }
                            placeholder="e.g. Solar installed"
                            className="!py-1.5 !text-xs font-medium"
                          />
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                <Modal.Footer className="-mx-4 -mb-4">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setActiveModal(null)}
                    disabled={isSubmitting}
                  >
                    Cancel
                  </Button>
                  <Button
                    type="submit"
                    variant="primary"
                    size="sm"
                    disabled={isSubmitting}
                  >
                    Save Section Changes
                  </Button>
                </Modal.Footer>
              </Form>
            );
          }}
        </Formik>
      </Modal>
    </>
  );
};

export default HeroBanner;
