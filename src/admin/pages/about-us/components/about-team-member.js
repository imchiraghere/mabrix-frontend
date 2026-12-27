import { useMemo, useState } from "react";
import { Formik, Form, FieldArray } from "formik";
import Accordion from "../../../components/accordion";
import Modal from "../../../components/modal";
import ReorderModal from "../../../components/reorder-modal";
import Button from "../../../components/button";
import Label from "../../../components/label";
import SectionHeading from "../../../components/section-heading";
import { FormikInput } from "../../../components/input";
import MediaCardUploader from "../../../components/media-card-uploader";
import RenderImage from "../../../components/render-image";
import { usePageProvider } from "../provider";
import { getBlankTeamMember, getInitialTeamMember } from "../helper";
import { showToast } from "../../../utils/toast";
import {
  UsersIcon,
  CheckIcon,
  PlusIcon,
  Trash2Icon,
  ExternalLinkIcon,
  HashIcon,
  GripVerticalIcon,
} from "@animateicons/react/lucide";

const normalizeMembersWithId = (list = []) => {
  const used = new Set();
  return list.map((m, idx) => {
    let id = m?.id ? String(m.id) : `member-${idx + 1}`;
    while (used.has(id)) {
      id = `${id}-${idx + 1}`;
    }
    used.add(id);
    return { ...m, id };
  });
};

const toReorderItems = (list = []) =>
  normalizeMembersWithId(list).map((m, idx) => ({
    id: m.id,
    title: m.name || `Team Member #${idx + 1}`,
    subtitle: m.role || "",
    tag: m.tag || "",
    image: m.image || "",
  }));

const renderMemberReorderCard = (item, index) => (
  <>
    <div className="relative w-full aspect-[4/4.2] bg-slate-100 dark:bg-slate-900 overflow-hidden">
      {item.image ? (
        <RenderImage
          fileKey={item.image}
          alt={item.title}
          loading="lazy"
          className="w-full h-full object-cover object-top pointer-events-none"
        />
      ) : (
        <div className="w-full h-full flex items-center justify-center bg-slate-100 dark:bg-slate-800 text-slate-400">
          <UsersIcon size={32} />
        </div>
      )}
      <div className="absolute inset-0 bg-gradient-to-t from-slate-950/60 via-transparent to-transparent" />
      <span className="absolute top-2.5 left-2.5 px-2.5 py-0.5 rounded-full bg-amber-400 text-slate-950 font-black text-xs shadow-md">
        #{index + 1}
      </span>
      <span className="absolute top-2.5 right-2.5 p-1.5 rounded-full bg-slate-950/70 text-white backdrop-blur-md">
        <GripVerticalIcon size={14} />
      </span>
    </div>
    <div className="p-3 min-w-0 space-y-1">
      {item.tag && (
        <span className="inline-flex items-center gap-1 text-[10px] font-bold text-amber-600 dark:text-amber-400 bg-amber-500/10 px-2 py-0.5 rounded-full border border-amber-500/20 max-w-full truncate">
          <span className="w-1.5 h-1.5 rounded-full bg-amber-500 shrink-0" />
          <span className="truncate">{item.tag}</span>
        </span>
      )}
      <h4 className="text-xs sm:text-sm font-bold text-slate-900 dark:text-white truncate" title={item.title}>
        {item.title}
      </h4>
      {item.subtitle && (
        <p className="text-[11px] font-medium text-slate-600 dark:text-slate-300 truncate" title={item.subtitle}>
          {item.subtitle}
        </p>
      )}
    </div>
  </>
);

export default function AboutTeamMember() {
  const {
    aboutData,
    openAccordion,
    toggleAccordion,
    activeModal,
    setActiveModal,
    updateSection,
    isSaving,
    isSectionActive,
    toggleSectionStatus,
  } = usePageProvider();

  const [isSequenceModalOpen, setIsSequenceModalOpen] = useState(false);
  const [isDraftSequenceOpen, setIsDraftSequenceOpen] = useState(false);

  const teamData = aboutData?.team_member || {};
  const members = useMemo(() => normalizeMembersWithId(teamData?.members || []), [teamData?.members]);
  const reorderItems = useMemo(() => toReorderItems(members), [members]);

  return (
    <>
      <Accordion
        index={8}
        title="Team Members & Core Specialists"
        subtitle="4-column team cards with portrait photo, tag badge, LinkedIn link, role, and short about bio."
        icon={UsersIcon}
        isOpen={openAccordion === "about-team-member"}
        onToggle={() => toggleAccordion("about-team-member")}
        onEdit={() => setActiveModal("about-team-member")}
        isActive={isSectionActive("about-team-member")}
        onStatusToggle={() => toggleSectionStatus("about-team-member", "Team Members")}
        extraActions={
          <Button
            variant="outline"
            size="xs"
            leftIcon={<HashIcon size={13} />}
            disabled={members.length < 2}
            onClick={(e) => {
              e.stopPropagation();
              setIsSequenceModalOpen(true);
            }}
          >
            Update Sequence
          </Button>
        }
      >
        <div className="bg-slate-50 dark:bg-[#0c102c] p-4 sm:p-5 rounded-2xl border border-slate-200/90 dark:border-slate-800 shadow-sm space-y-4">
          <SectionHeading
            tag_title={teamData.tag_title}
            title_dark={teamData.title_dark}
            title_light={teamData.title_light}
            desc={teamData.desc}
            align="center"
            titleClassName="text-sm font-bold"
            descClassName="text-slate-600 dark:text-slate-300 text-xs leading-relaxed max-w-2xl mx-auto"
          />

          {members.length === 0 ? (
            <div className="py-6 text-center text-xs text-slate-400 italic">
              No team members configured yet. Click Edit to add team members.
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
              {members.map((m, idx) => (
                <div
                  key={m.id || idx}
                  className="relative rounded-xl bg-white dark:bg-[#101438] border border-slate-200 dark:border-slate-800 overflow-hidden shadow-2xs flex flex-col group"
                >
                  <div className="relative aspect-[4/4] w-full bg-slate-100 dark:bg-slate-900 overflow-hidden">
                    {m.image ? (
                      <RenderImage
                        fileKey={m.image}
                        alt={m.name || "Team Member"}
                        loading="lazy"
                        className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-slate-400">
                        <UsersIcon size={28} />
                      </div>
                    )}
                    <div className="absolute top-2 right-2 bg-[#0c1033]/85 backdrop-blur-xs px-2 py-0.5 rounded-full border border-white/20 text-white text-[10px] font-bold">
                      #{idx + 1}
                    </div>
                  </div>

                  <div className="p-3 space-y-1.5 flex-1 flex flex-col justify-between">
                    <div className="space-y-1">
                      <div className="flex items-center justify-between gap-1.5">
                        {m.tag ? (
                          <span className="inline-flex items-center gap-1 text-[10px] font-bold text-amber-600 dark:text-amber-400 bg-amber-500/10 px-2 py-0.5 rounded-full border border-amber-500/20">
                            <span className="w-1.5 h-1.5 rounded-full bg-amber-500" />
                            <span>{m.tag}</span>
                          </span>
                        ) : (
                          <span />
                        )}
                        {m.linkedin && (
                          <ExternalLinkIcon size={12} className="text-sky-600 shrink-0" />
                        )}
                      </div>

                      <h4 className="text-xs font-bold text-slate-900 dark:text-white leading-snug">
                        {m.name}
                      </h4>

                      {m.role && (
                        <div className="text-[11px] font-semibold text-slate-600 dark:text-slate-300">
                          {m.role}
                        </div>
                      )}
                    </div>

                    {m.about && (
                      <div className="pt-1.5 border-t border-slate-100 dark:border-slate-800">
                        <span className="block text-[9px] font-bold uppercase tracking-wider text-slate-400">
                          About
                        </span>
                      </div>
                    )}
                  </div>

                  {m.about && (
                    <div className="absolute inset-0 z-10 bg-white/95 dark:bg-[#101438]/95 backdrop-blur-xs p-3.5 flex flex-col justify-between translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-out">
                      <div className="space-y-1">
                        <div className="flex items-center justify-between gap-1.5">
                          {m.tag ? (
                            <span className="inline-flex items-center gap-1 text-[10px] font-bold text-amber-600 dark:text-amber-400 bg-amber-500/10 px-2 py-0.5 rounded-full border border-amber-500/20">
                              <span className="w-1.5 h-1.5 rounded-full bg-amber-500" />
                              <span>{m.tag}</span>
                            </span>
                          ) : (
                            <span />
                          )}
                          {m.linkedin && (
                            <ExternalLinkIcon size={12} className="text-sky-600 shrink-0" />
                          )}
                        </div>

                        <h4 className="text-xs font-bold text-slate-900 dark:text-white leading-snug">
                          {m.name}
                        </h4>

                        {m.role && (
                          <div className="text-[11px] font-semibold text-slate-600 dark:text-slate-300">
                            {m.role}
                          </div>
                        )}
                      </div>

                      <div className="pt-2 mt-2 border-t border-slate-100 dark:border-slate-800 flex-1 overflow-y-auto">
                        <span className="block text-[9px] font-bold uppercase tracking-wider text-amber-600 dark:text-amber-400 mb-1">
                          About
                        </span>
                        <p className="text-[11px] text-slate-600 dark:text-slate-300 leading-relaxed">
                          {m.about}
                        </p>
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      </Accordion>

      <Modal
        isOpen={activeModal === "about-team-member"}
        onClose={() => {
          if (!isDraftSequenceOpen) setActiveModal(null);
        }}
        title="Edit Team Members Section"
        subtitle="Manage section heading, member details, and drag-and-drop card sequence."
        icon={UsersIcon}
        maxWidth="max-w-4xl"
      >
        <Formik
          initialValues={getInitialTeamMember(teamData)}
          enableReinitialize
          onSubmit={(values) => updateSection("team_member", values)}
        >
          {({ values, setFieldValue, isSubmitting }) => {
            const draftMembers = normalizeMembersWithId(values.members || []);

            return (
              <>
                <Form className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    <FormikInput name="tag_title" label="Section Tag" placeholder="e.g. Meet Our Team" required />
                    <FormikInput name="title_dark" label="Title (Dark Part)" placeholder="e.g. Driven by Vision." required />
                    <FormikInput name="title_light" label="Title (Highlight Part)" placeholder="e.g. Powered by People." required />
                  </div>

                  <FormikInput
                    as="textarea"
                    rows={2}
                    name="desc"
                    label="Section Description"
                    placeholder="Short introduction about the team..."
                    required
                  />

                  <FieldArray name="members">
                    {({ push, remove }) => (
                      <div className="space-y-3">
                        <div className="flex items-center justify-between gap-2 flex-wrap">
                          <Label label={`Team Members (${(values.members || []).length})`} />
                          <div className="flex items-center gap-2">
                            <Button
                              type="button"
                              variant="outline"
                              size="xs"
                              leftIcon={<HashIcon size={12} />}
                              disabled={(values.members || []).length < 2}
                              onClick={() => setIsDraftSequenceOpen(true)}
                            >
                              Update Sequence
                            </Button>
                            <Button
                              type="button"
                              variant="outline"
                              size="xs"
                              leftIcon={<PlusIcon size={12} />}
                              onClick={() =>
                                push({
                                  ...getBlankTeamMember(),
                                  id: `member-${Date.now()}-${(values.members || []).length + 1}`,
                                })
                              }
                            >
                              Add Member
                            </Button>
                          </div>
                        </div>

                        <div className="space-y-4 max-h-[460px] overflow-y-auto">
                          {(values.members || []).map((member, idx) => (
                            <div
                              key={member?.id || idx}
                              className="p-4 bg-slate-50 dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 space-y-3 relative"
                            >
                              <div className="flex items-center justify-between pr-8">
                                <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-amber-500/15 text-amber-700 dark:text-amber-400 border border-amber-500/30 text-[10px] font-bold">
                                  Position #{idx + 1}
                                </span>
                              </div>

                              <button
                                type="button"
                                onClick={() => remove(idx)}
                                className="absolute top-3 right-3 p-1.5 text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-950/30 rounded-lg cursor-pointer"
                                title="Remove Member"
                              >
                                <Trash2Icon size={14} />
                              </button>

                              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pr-8">
                                <FormikInput name={`members.${idx}.name`} label="Full Name" placeholder="e.g. Prakhar Srivastav" required />
                                <FormikInput name={`members.${idx}.role`} label="Role / Designation" placeholder="e.g. Founder & CEO" required />
                                <FormikInput name={`members.${idx}.tag`} label="Tag Pill" placeholder="e.g. Leadership" />
                              </div>

                              <FormikInput
                                name={`members.${idx}.linkedin`}
                                label="LinkedIn Profile URL"
                                placeholder="https://www.linkedin.com/in/..."
                              />

                              <FormikInput
                                as="textarea"
                                rows={2}
                                name={`members.${idx}.about`}
                                label="About (Short Bio)"
                                placeholder="Brief bio shown at the bottom of the card..."
                              />

                              <div>
                                <Label label="Member Portrait Photo" />
                                <MediaCardUploader
                                  type="image"
                                  value={values.members[idx]?.image}
                                  onUpload={(url) => setFieldValue(`members.${idx}.image`, url)}
                                  onRemove={() => setFieldValue(`members.${idx}.image`, "")}
                                  label="Portrait Photo"
                                  sublabel="Recommended: 400x420px"
                                />
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </FieldArray>

                  <div className="pt-4 border-t border-slate-200 dark:border-slate-800 flex justify-end gap-2">
                    <Button variant="outline" size="sm" onClick={() => setActiveModal(null)} disabled={isSubmitting}>
                      Cancel
                    </Button>
                    <Button variant="primary" size="sm" type="submit" leftIcon={<CheckIcon size={14} />} disabled={isSubmitting}>
                      Save Team Section
                    </Button>
                  </div>
                </Form>

                {isDraftSequenceOpen && (
                  <ReorderModal
                    isOpen={isDraftSequenceOpen}
                    onClose={() => setIsDraftSequenceOpen(false)}
                    zIndex={1050}
                    title="Update Team Members Sequence"
                    subtitle="Drag and drop cards to set their display order, then save the Team section."
                    columns="grid-cols-1 sm:grid-cols-2 lg:grid-cols-4"
                    renderCard={renderMemberReorderCard}
                    items={toReorderItems(draftMembers)}
                    onSave={async (ordered) => {
                      const byId = new Map(draftMembers.map((m) => [String(m.id), m]));
                      const next = ordered.map((o) => byId.get(String(o.id))).filter(Boolean);
                      setFieldValue("members", next);
                      showToast({
                        title: "Sequence Applied",
                        message: "Order updated in draft. Click 'Save Team Section' to persist to website.",
                        type: "success",
                      });
                      return true;
                    }}
                  />
                )}
              </>
            );
          }}
        </Formik>
      </Modal>

      {isSequenceModalOpen && (
        <ReorderModal
          isOpen={isSequenceModalOpen}
          onClose={() => setIsSequenceModalOpen(false)}
          title="Update Team Members Sequence"
          subtitle="Drag and drop the team member cards to set their order on the About Us page."
          columns="grid-cols-1 sm:grid-cols-2 lg:grid-cols-4"
          renderCard={renderMemberReorderCard}
          items={reorderItems}
          isSaving={isSaving}
          onSave={async (ordered) => {
            const byId = new Map(members.map((m) => [String(m.id), m]));
            const next = ordered.map((o) => byId.get(String(o.id))).filter(Boolean);
            return updateSection(
              "team_member",
              { ...teamData, members: next },
              {
                toastTitle: "Sequence Updated",
                toastMessage: "Team member order saved. The website now follows this order.",
              },
            );
          }}
        />
      )}
    </>
  );
}
