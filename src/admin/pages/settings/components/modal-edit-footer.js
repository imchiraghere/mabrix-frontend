import { useState, useEffect } from "react";
import Modal from "../../../components/modal";
import Button from "../../../components/button";
import Input from "../../../components/input";
import { useConfirmModal } from "../../../components/confirm-modal";
import { IconSelector, RenderIcon } from "../../../components/icon-selector";
import {
  getBlankFooterAddress,
  getBlankFooterLink,
  getBlankFooterSocial,
  getInitialFooter,
  PRESET_SOCIAL_COLORS,
} from "../helper";
import {
  SaveIcon,
  SparklesIcon,
  PlusIcon,
  Trash2Icon,
  MapPinIcon,
  PhoneIcon,
  LinkIcon,
  ShareIcon,
  PaletteIcon,
  ShieldCheckIcon,
} from "@animateicons/react/lucide";

export default function ModalEditFooter({ isOpen, data, onSave, onClose }) {
  const { confirm } = useConfirmModal();

  const [footer, setFooter] = useState(() => getInitialFooter(data));

  useEffect(() => {
    if (isOpen && data) {
      setFooter(getInitialFooter(data));
    }
  }, [isOpen, data]);

  const handleField = (field, value) => {
    setFooter((prev) => ({ ...prev, [field]: value }));
  };

  const handleContactField = (field, value) => {
    setFooter((prev) => ({
      ...prev,
      contact: {
        ...prev.contact,
        [field]: value,
      },
    }));
  };

  const handleAddressField = (field, value) => {
    setFooter((prev) => ({
      ...prev,
      address: {
        ...prev.address,
        [field]: value,
      },
    }));
  };

  const handleAddAddressCard = () => {
    setFooter((prev) => ({
      ...prev,
      address: {
        ...prev.address,
        cards: [...(prev.address.cards || []), getBlankFooterAddress()],
      },
    }));
  };

  const handleAddressCardChange = (idx, field, value) => {
    setFooter((prev) => {
      const updated = [...(prev.address.cards || [])];
      updated[idx] = { ...updated[idx], [field]: value };
      return {
        ...prev,
        address: {
          ...prev.address,
          cards: updated,
        },
      };
    });
  };

  const handleDeleteAddressCard = async (idx, title) => {
    const ok = await confirm({
      title: "Remove Address Card",
      message: `Are you sure you want to remove address "${title || `#${idx + 1}`}"?`,
      confirmText: "Remove Address",
      confirmVariant: "delete",
    });
    if (ok) {
      setFooter((prev) => ({
        ...prev,
        address: {
          ...prev.address,
          cards: (prev.address.cards || []).filter((_, i) => i !== idx),
        },
      }));
    }
  };

  // Phones handlers
  const handleAddPhone = () => {
    setFooter((prev) => ({
      ...prev,
      contact: {
        ...prev.contact,
        phones: [...prev.contact.phones, ""],
      },
    }));
  };

  const handlePhoneChange = (idx, value) => {
    setFooter((prev) => {
      const updated = [...prev.contact.phones];
      updated[idx] = value;
      return {
        ...prev,
        contact: {
          ...prev.contact,
          phones: updated,
        },
      };
    });
  };

  const handleDeletePhone = (idx) => {
    setFooter((prev) => ({
      ...prev,
      contact: {
        ...prev.contact,
        phones: prev.contact.phones.filter((_, i) => i !== idx),
      },
    }));
  };

  // Quick Links handlers
  const handleAddQuickLink = () => {
    setFooter((prev) => ({
      ...prev,
      quick_links: [...prev.quick_links, getBlankFooterLink()],
    }));
  };

  const handleQuickLinkChange = (idx, field, value) => {
    setFooter((prev) => {
      const updated = [...prev.quick_links];
      updated[idx] = { ...updated[idx], [field]: value };
      return { ...prev, quick_links: updated };
    });
  };

  const handleDeleteQuickLink = async (idx, title) => {
    const ok = await confirm({
      title: "Remove Quick Link",
      message: `Are you sure you want to remove link "${title || `#${idx + 1}`
      }"?`,
      confirmText: "Remove Link",
      confirmVariant: "delete",
    });
    if (ok) {
      setFooter((prev) => ({
        ...prev,
        quick_links: prev.quick_links.filter((_, i) => i !== idx),
      }));
    }
  };

  // Legal Links handlers
  const handleAddLegalLink = () => {
    setFooter((prev) => ({
      ...prev,
      legal_links: [...prev.legal_links, getBlankFooterLink()],
    }));
  };

  const handleLegalLinkChange = (idx, field, value) => {
    setFooter((prev) => {
      const updated = [...prev.legal_links];
      updated[idx] = { ...updated[idx], [field]: value };
      return { ...prev, legal_links: updated };
    });
  };

  const handleDeleteLegalLink = async (idx, title) => {
    const ok = await confirm({
      title: "Remove Policy Link",
      message: `Are you sure you want to remove policy link "${title || `#${idx + 1}`
      }"?`,
      confirmText: "Remove Link",
      confirmVariant: "delete",
    });
    if (ok) {
      setFooter((prev) => ({
        ...prev,
        legal_links: prev.legal_links.filter((_, i) => i !== idx),
      }));
    }
  };

  // Socials handlers
  const handleAddSocial = () => {
    setFooter((prev) => ({
      ...prev,
      socials: [...(prev.socials || []), getBlankFooterSocial()],
    }));
  };

  const handleSocialChange = (idx, field, value) => {
    setFooter((prev) => {
      const updated = [...(prev.socials || [])];
      updated[idx] = { ...updated[idx], [field]: value };
      return { ...prev, socials: updated };
    });
  };

  const handleDeleteSocial = async (idx, name) => {
    const ok = await confirm({
      title: "Remove Social Channel",
      message: `Are you sure you want to remove social channel "${name || `#${idx + 1}`
      }"?`,
      confirmText: "Remove Channel",
      confirmVariant: "delete",
    });
    if (ok) {
      setFooter((prev) => ({
        ...prev,
        socials: (prev.socials || []).filter((_, i) => i !== idx),
      }));
    }
  };

  const handleSubmit = (e) => {
    if (e) e.preventDefault();
    onSave({
      is_active: footer.is_active,
      about: {
        title: footer.logo_title,
        description: footer.aboutBlurb,
      },
      watermarkText: footer.watermarkText,
      copyright: footer.copyright,
      quick_links_title: footer.quick_links_title,
      contact: { ...footer.contact },
      address: {
        title: footer.address.title,
        icon: footer.address.icon,
        cards: (footer.address.cards || []).map((c) => ({
          title: c.title || "",
          text: c.text || "",
          mapUrl: c.mapUrl || "",
        })),
      },
      quick_links: footer.quick_links.map((link) => ({ title: link.title, url: link.url })),
      legal_links: footer.legal_links.map((link) => ({ title: link.title, url: link.url })),
      socials: (footer.socials || []).map((s) => ({
        id: s.id,
        name: s.name,
        icon: s.icon,
        color: s.color,
        url: s.url,
        href: s.url,
      })),
    });
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Edit Website Footer Settings"
      subtitle="Configure corporate about blurb, contact channels, office addresses, quick links, privacy policies, and social media channels matching live website structure."
      icon={SparklesIcon}
      placement="drawer"
      maxWidth="max-w-4xl"
      footer={
        <>
          <Button variant="outline" size="md" onClick={onClose}>
            Cancel
          </Button>
          <Button
            variant="primary"
            size="md"
            leftIcon={<SaveIcon size={16} />}
            onClick={handleSubmit}
          >
            Save Footer
          </Button>
        </>
      }
    >
      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Section 1: Company About & Giant Watermark */}
        <Modal.Section
          title="Company About & Giant Background Watermark"
          description="Company title, summary bio, giant watermark background text, and copyright statement"
        >
          <div className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Input
                label="Company / Brand Title"
                value={footer.logo_title || ""}
                onChange={(e) => handleField("logo_title", e.target.value)}
                placeholder="About Company / RAYSTEEDS ENERGY"
              />
              <Input
                label="Giant Background Watermark"
                value={footer.watermarkText || ""}
                onChange={(e) => handleField("watermarkText", e.target.value)}
                placeholder="RAYSTEEDS"
                hint="Renders in subtle giant lettering across the bottom footer"
              />
            </div>

            <Input
              label="Company About Description"
              as="textarea"
              rows={3}
              value={footer.aboutBlurb || ""}
              onChange={(e) => handleField("aboutBlurb", e.target.value)}
              placeholder="At Raysteeds Energy, we are deeply committed to combating climate change..."
            />

            <Input
              label="Quick Links Column Title"
              value={footer.quick_links_title || ""}
              onChange={(e) => handleField("quick_links_title", e.target.value)}
            />

            <Input
              label="Official Copyright Notice"
              value={footer.copyright || ""}
              onChange={(e) => handleField("copyright", e.target.value)}
              placeholder="© 2026 Raysteeds Energy Private Limited. All Rights Reserved."
            />
          </div>
        </Modal.Section>

        {/* Section 2: Contact Channels */}
        <Modal.Section
          title="Contact Channels"
          description="Configure the Contact Us column titles, phone numbers, toll-free number, and official email"
        >
          <div className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-[100px_1fr_1fr] gap-3 items-end">
              <IconSelector label="Phone Icon" value={footer.contact.phoneIcon} onChange={(v) => handleContactField("phoneIcon", v)} />
              <Input
                label="Column Title"
                value={footer.contact.title || ""}
                onChange={(e) => handleContactField("title", e.target.value)}
                placeholder="Contact Us"
              />
              <Input
                label="Phone Numbers Label"
                value={footer.contact.phoneTitle || ""}
                onChange={(e) =>
                  handleContactField("phoneTitle", e.target.value)
                }
                placeholder="Phone Number"
              />
            </div>

            {/* Phone Numbers List */}
            <div className="space-y-2 p-3.5 rounded-xl bg-slate-50 dark:bg-[#0c102c] border border-slate-200 dark:border-slate-800">
              <div className="flex items-center justify-between">
                <label className="text-xs font-bold text-slate-700 dark:text-slate-300 flex items-center gap-1.5">
                  <PhoneIcon size={13} className="text-amber-500" />
                  Telephone Numbers ({footer.contact.phones.length})
                </label>
                <Button
                  type="button"
                  variant="outline"
                  size="xs"
                  leftIcon={<PlusIcon size={12} />}
                  onClick={handleAddPhone}
                >
                  Add Phone
                </Button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1">
                {footer.contact.phones.map((phone, idx) => (
                  <div key={idx} className="flex items-center gap-2">
                    <Input
                      value={phone}
                      onChange={(e) => handlePhoneChange(idx, e.target.value)}
                      placeholder="+91-7830777735"
                      className="flex-1"
                    />
                    <button
                      type="button"
                      onClick={() => handleDeletePhone(idx)}
                      className="p-2 rounded-lg text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-950/40 cursor-pointer"
                      title="Delete phone"
                    >
                      <Trash2Icon size={14} />
                    </button>
                  </div>
                ))}
              </div>
            </div>

            {/* Toll-Free & Email */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-2.5">
                <div className="grid grid-cols-[100px_1fr] gap-2.5 items-end">
                  <IconSelector label="Icon" value={footer.contact.tollFreeIcon} onChange={(v) => handleContactField("tollFreeIcon", v)} />
                  <Input
                    label="Toll-Free Title / Label"
                    value={footer.contact.tollFreeTitle || ""}
                    onChange={(e) =>
                      handleContactField("tollFreeTitle", e.target.value)
                    }
                    placeholder="Toll Free Number:"
                  />
                </div>
                <Input
                  label="Toll-Free Number"
                  value={footer.contact.tollFree || ""}
                  onChange={(e) =>
                    handleContactField("tollFree", e.target.value)
                  }
                  placeholder="18008906121"
                />
              </div>

              <div className="space-y-2.5">
                <div className="grid grid-cols-[100px_1fr] gap-2.5 items-end">
                  <IconSelector label="Icon" value={footer.contact.emailIcon} onChange={(v) => handleContactField("emailIcon", v)} />
                  <Input
                    label="Email Title / Label"
                    value={footer.contact.emailTitle || ""}
                    onChange={(e) =>
                      handleContactField("emailTitle", e.target.value)
                    }
                    placeholder="Email Address"
                  />
                </div>
                <Input
                  label="Official Email"
                  value={footer.contact.email || ""}
                  onChange={(e) => handleContactField("email", e.target.value)}
                  placeholder="contact@mabrix.com"
                />
              </div>
            </div>
          </div>
        </Modal.Section>

        {/* Section 3: Office & Facility Addresses */}
        <Modal.Section
          title="Our Addresses"
          description="Add, edit, or delete corporate office, unit, or warehouse facility address cards"
        >
          <div className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Input
                label="Address Column Title"
                value={footer.address.title || ""}
                onChange={(e) => handleAddressField("title", e.target.value)}
                placeholder="Our Address"
              />
              <IconSelector
                label="Address Cards Icon"
                value={footer.address.icon}
                onChange={(v) => handleAddressField("icon", v)}
              />
            </div>

            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-slate-700 dark:text-slate-300 flex items-center gap-1.5">
                <MapPinIcon size={13} className="text-amber-500" />
                Address Cards ({(footer.address?.cards || []).length})
              </span>
              <Button
                type="button"
                variant="outline"
                size="xs"
                leftIcon={<PlusIcon size={12} />}
                onClick={handleAddAddressCard}
              >
                Add Address Card
              </Button>
            </div>

            {(footer.address?.cards || []).length === 0 ? (
              <p className="text-xs text-slate-400 dark:text-slate-500 italic py-4 px-4 text-center rounded-xl border border-dashed border-slate-200 dark:border-slate-800">
                No address cards added. Click Add Address Card to create one.
              </p>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {(footer.address?.cards || []).map((card, idx) => (
                  <div
                    key={idx}
                    className="p-3.5 bg-slate-50 dark:bg-[#0c102c] border border-slate-200 dark:border-slate-800 rounded-xl space-y-3"
                  >
                    <div className="flex items-center justify-between gap-2 pb-1 border-b border-slate-200/80 dark:border-slate-800">
                      <span className="text-xs font-bold text-amber-500 flex items-center gap-1.5">
                        <MapPinIcon size={14} />
                        {card.title || `Address Card #${idx + 1}`}
                      </span>
                      <button
                        type="button"
                        onClick={() => handleDeleteAddressCard(idx, card.title)}
                        className="p-1.5 text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-950/40 rounded-lg cursor-pointer transition-colors"
                        title="Delete address card"
                      >
                        <Trash2Icon size={14} />
                      </button>
                    </div>
                    <Input
                      label="Card Title"
                      value={card.title || ""}
                      onChange={(e) =>
                        handleAddressCardChange(idx, "title", e.target.value)
                      }
                      placeholder="e.g. Corporate Office or Unit & Warehouse Facility"
                    />
                    <Input
                      label="Full Address Text"
                      as="textarea"
                      rows={2}
                      value={card.text || ""}
                      onChange={(e) =>
                        handleAddressCardChange(idx, "text", e.target.value)
                      }
                      placeholder="Full street / facility address..."
                    />
                    <Input
                      label="Google Maps URL"
                      value={card.mapUrl || ""}
                      onChange={(e) =>
                        handleAddressCardChange(idx, "mapUrl", e.target.value)
                      }
                      placeholder="https://maps.google.com/?q=..."
                    />
                  </div>
                ))}
              </div>
            )}
          </div>
        </Modal.Section>

        {/* Section 4: Quick Links Directory */}
        <Modal.Section
          title="Quick Links Directory"
          description="Manage the list of navigation links rendered in the Quick Links column"
        >
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-slate-700 dark:text-slate-300 flex items-center gap-1.5">
                <LinkIcon size={13} className="text-amber-500" />
                Quick Links ({footer.quick_links.length})
              </span>
              <Button
                type="button"
                variant="outline"
                size="xs"
                leftIcon={<PlusIcon size={12} />}
                onClick={handleAddQuickLink}
              >
                Add Quick Link
              </Button>
            </div>

            <div className="space-y-2 max-h-60 overflow-y-auto pr-1">
              {footer.quick_links.map((link, idx) => (
                <div
                  key={idx}
                  className="flex items-center gap-2 p-2 rounded-lg bg-slate-50 dark:bg-[#0c102c] border border-slate-200 dark:border-slate-800"
                >
                  <input
                    type="text"
                    value={link.title || ""}
                    onChange={(e) =>
                      handleQuickLinkChange(idx, "title", e.target.value)
                    }
                    placeholder="Link Title (e.g. Products)"
                    className="w-1/2 text-xs font-bold px-2 py-1.5 rounded bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-white"
                  />
                  <input
                    type="text"
                    value={link.url || ""}
                    onChange={(e) =>
                      handleQuickLinkChange(idx, "url", e.target.value)
                    }
                    placeholder="Link URL (/products)"
                    className="w-1/2 text-xs font-mono px-2 py-1.5 rounded bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-300"
                  />
                  <button
                    type="button"
                    onClick={() => handleDeleteQuickLink(idx, link.title)}
                    className="p-1 text-rose-500 hover:bg-rose-100 dark:hover:bg-rose-950/60 rounded cursor-pointer shrink-0"
                    title="Delete quick link"
                  >
                    <Trash2Icon size={14} />
                  </button>
                </div>
              ))}
            </div>
          </div>
        </Modal.Section>

        {/* Section 5: Legal & Privacy Policy Links */}
        <Modal.Section
          title="Legal & Privacy Policy Directory"
          description="Manage compliance policy links (Privacy Policy, Terms of Service, Sitemap, etc.) displayed at the bottom of the footer"
        >
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-slate-700 dark:text-slate-300 flex items-center gap-1.5">
                <ShieldCheckIcon size={13} className="text-amber-500" />
                Legal & Policy Links ({footer.legal_links.length})
              </span>
              <Button
                type="button"
                variant="outline"
                size="xs"
                leftIcon={<PlusIcon size={12} />}
                onClick={handleAddLegalLink}
              >
                Add Policy Link
              </Button>
            </div>

            <div className="space-y-2 max-h-60 overflow-y-auto pr-1">
              {footer.legal_links.map((link, idx) => (
                <div
                  key={idx}
                  className="flex items-center gap-2 p-2 rounded-lg bg-slate-50 dark:bg-[#0c102c] border border-slate-200 dark:border-slate-800"
                >
                  <input
                    type="text"
                    value={link.title || ""}
                    onChange={(e) =>
                      handleLegalLinkChange(idx, "title", e.target.value)
                    }
                    placeholder="Policy Title (e.g. Privacy Policy)"
                    className="w-1/2 text-xs font-bold px-2 py-1.5 rounded bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-white"
                  />
                  <input
                    type="text"
                    value={link.url || ""}
                    onChange={(e) =>
                      handleLegalLinkChange(idx, "url", e.target.value)
                    }
                    placeholder="Policy URL (/privacy-policy)"
                    className="w-1/2 text-xs font-mono px-2 py-1.5 rounded bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-300"
                  />
                  <button
                    type="button"
                    onClick={() => handleDeleteLegalLink(idx, link.title)}
                    className="p-1 text-rose-500 hover:bg-rose-100 dark:hover:bg-rose-950/60 rounded cursor-pointer shrink-0"
                    title="Delete policy link"
                  >
                    <Trash2Icon size={14} />
                  </button>
                </div>
              ))}
            </div>
          </div>
        </Modal.Section>

        {/* Section 6: Social Channels & Dynamic Icons */}
        <Modal.Section
          title="Social Media Channels"
          description="Manage social profile icons using the global dynamic icon modal, select custom brand colors, and configure direct profile URLs"
        >
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <label className="text-xs font-bold text-slate-700 dark:text-slate-300 flex items-center gap-1.5">
                <ShareIcon size={13} className="text-amber-500" />
                Active Social Channels ({(footer.socials || []).length})
              </label>
              <Button
                type="button"
                variant="outline"
                size="xs"
                leftIcon={<PlusIcon size={12} />}
                onClick={handleAddSocial}
              >
                Add Social Channel
              </Button>
            </div>

            {/* Live Interactive Footer Buttons Preview */}
            {(footer.socials || []).length > 0 && (
              <div className="p-3 rounded-xl bg-slate-900 border border-slate-800 flex items-center justify-between gap-3 flex-wrap">
                <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">
                  Live Footer Buttons Preview:
                </span>
                <div className="flex items-center gap-2 flex-wrap">
                  {(footer.socials || []).map((s, idx) => (
                    <div
                      key={idx}
                      className="group flex items-center gap-1.5 px-2.5 py-1 rounded-lg border text-xs font-semibold shadow-xs transition-transform hover:scale-105"
                      style={{
                        backgroundColor: `${s.color || "#ffbe18"}18`,
                        borderColor: `${s.color || "#ffbe18"}50`,
                        color: s.color || "#ffbe18",
                      }}
                      title={`${s.name || "Channel"} (${s.icon || "GlobeIcon"
                      })`}
                    >
                      <RenderIcon name={s.icon || "GlobeIcon"} size={14} />
                      <span className="text-[11px] font-bold">
                        {s.name || "Untitled"}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* List of Editable Social Cards */}
            <div className="space-y-3 max-h-[420px] overflow-y-auto pr-1">
              {(footer.socials || []).map((s, idx) => (
                <div
                  key={s.id || idx}
                  className="p-3.5 rounded-xl bg-slate-50 dark:bg-[#0c102c] border border-slate-200 dark:border-slate-800 space-y-3 relative group"
                >
                  <div className="flex items-center justify-between gap-2 pb-2 border-b border-slate-200 dark:border-slate-800/80">
                    <div className="flex items-center gap-2">
                      <div
                        className="w-7 h-7 rounded-lg flex items-center justify-center border shadow-2xs shrink-0"
                        style={{
                          backgroundColor: `${s.color || "#ffbe18"}20`,
                          borderColor: `${s.color || "#ffbe18"}60`,
                          color: s.color || "#ffbe18",
                        }}
                      >
                        <RenderIcon name={s.icon || "GlobeIcon"} size={14} />
                      </div>
                      <span className="text-xs font-bold text-slate-800 dark:text-slate-200">
                        {s.name || `Social Channel #${idx + 1}`}
                      </span>
                    </div>

                    <button
                      type="button"
                      onClick={() => handleDeleteSocial(idx, s.name)}
                      className="p-1.5 text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-950/40 rounded-lg cursor-pointer transition-colors"
                      title="Remove social channel"
                    >
                      <Trash2Icon size={14} />
                    </button>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <Input
                      label="Platform / Network Name"
                      value={s.name || ""}
                      onChange={(e) =>
                        handleSocialChange(idx, "name", e.target.value)
                      }
                      placeholder="e.g. Facebook, Instagram, LinkedIn, YouTube"
                    />

                    <Input
                      label="Target Profile / Web Link URL"
                      value={s.url || ""}
                      onChange={(e) =>
                        handleSocialChange(idx, "url", e.target.value)
                      }
                      placeholder="https://..."
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                    {/* Dynamic Icon Selector */}
                    <div>
                      <IconSelector
                        label="Platform Icon (Global Icon Modal)"
                        value={s.icon || "GlobeIcon"}
                        onChange={(iconKey) =>
                          handleSocialChange(idx, "icon", iconKey)
                        }
                        modalTitle={`Choose Icon for ${s.name || "Social Channel"
                        }`}
                        placeholder="Select icon..."
                      />
                    </div>

                    {/* Color Picker & Presets */}
                    <div className="space-y-1.5">
                      <label className="text-xs font-bold text-slate-700 dark:text-slate-300 flex items-center gap-1">
                        <PaletteIcon size={13} className="text-amber-500" />
                        Icon Brand Color
                      </label>

                      <div className="flex items-center gap-2">
                        <input
                          type="color"
                          value={s.color || "#ffbe18"}
                          onChange={(e) =>
                            handleSocialChange(idx, "color", e.target.value)
                          }
                          className="w-10 h-9 p-0.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 cursor-pointer shrink-0"
                          title="Pick custom color"
                        />
                        <input
                          type="text"
                          value={s.color || "#ffbe18"}
                          onChange={(e) =>
                            handleSocialChange(idx, "color", e.target.value)
                          }
                          placeholder="#ffbe18"
                          className="w-28 text-xs font-mono font-bold uppercase px-2.5 py-2 rounded-xl bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-100"
                        />
                      </div>

                      {/* Presets */}
                      <div className="flex items-center gap-1.5 pt-1 flex-wrap">
                        <span className="text-[10px] text-slate-400 font-semibold mr-0.5">
                          Presets:
                        </span>
                        {PRESET_SOCIAL_COLORS.map((preset) => (
                          <button
                            key={preset.label}
                            type="button"
                            onClick={() =>
                              handleSocialChange(idx, "color", preset.color)
                            }
                            className="group relative w-5 h-5 rounded-full border border-white/20 shadow-2xs cursor-pointer transition-transform hover:scale-125 focus:ring-2 focus:ring-offset-1"
                            style={{ backgroundColor: preset.color }}
                            title={`${preset.label} (${preset.color})`}
                          />
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Modal.Section>
      </form>
    </Modal>
  );
}
