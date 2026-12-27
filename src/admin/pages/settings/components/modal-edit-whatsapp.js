import { useState } from "react";
import Modal from "../../../components/modal";
import Button from "../../../components/button";
import Input from "../../../components/input";
import ToggleSwitch from "../../../components/toggle";
import MediaCardUploader from "../../../components/media-card-uploader";
import { useConfirmModal } from "../../../components/confirm-modal";
import { getInitialWhatsApp, validateWhatsApp } from "../helper";
import { SaveIcon, MessageCircleIcon } from "@animateicons/react/lucide";

export default function ModalEditWhatsApp({ data, isSaving, onSave, onClose }) {
  const { confirm } = useConfirmModal();
  const [initial] = useState(() => getInitialWhatsApp(data));
  const [form, setForm] = useState(initial);
  const [errors, setErrors] = useState({});
  const isDirty = JSON.stringify(form) !== JSON.stringify(initial);

  const setField = (field, value) => {
    setErrors((prev) => ({ ...prev, [field]: undefined }));
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const requestClose = async () => {
    if (isSaving) return;
    if (isDirty) {
      const discard = await confirm({
        title: "Discard Unsaved Changes?",
        message: "You have unsaved WhatsApp button changes. Discard them and close?",
        confirmText: "Discard Changes",
        confirmVariant: "delete",
      });
      if (!discard) return;
    }
    onClose();
  };

  const handleSave = () => {
    const found = validateWhatsApp(form);
    setErrors(found);
    if (Object.keys(found).length > 0) return;
    onSave({ ...form, phone_number: form.phone_number.replace(/\D/g, "") });
  };

  return (
    <Modal
      isOpen
      onClose={requestClose}
      title="Floating WhatsApp Chat Button"
      subtitle="Shown at the corner of every website page."
      icon={MessageCircleIcon}
      maxWidth="max-w-2xl"
      footer={
        <>
          <Button variant="outline" size="md" onClick={requestClose} disabled={isSaving}>
            Cancel
          </Button>
          <Button
            variant="primary"
            size="md"
            leftIcon={<SaveIcon size={16} />}
            loading={isSaving}
            disabled={isSaving}
            onClick={handleSave}
          >
            Save WhatsApp Settings
          </Button>
        </>
      }
    >
      <div className="space-y-4">
        <Modal.Section title="Account">
          <ToggleSwitch
            label="Show the button on the website"
            enabled={form.is_active}
            onChange={(value) => setField("is_active", value)}
          />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <Input
              label="WhatsApp Number"
              placeholder="919876543210"
              hint="Country code followed by the number."
              value={form.phone_number}
              error={errors.phone_number}
              onChange={(e) => setField("phone_number", e.target.value)}
            />
            <Input
              label="Account Name"
              placeholder="Your company name"
              value={form.account_name}
              error={errors.account_name}
              onChange={(e) => setField("account_name", e.target.value)}
            />
          </div>
          <div className="max-w-[160px]">
            <MediaCardUploader
              type="image"
              value={form.avatar}
              label="Avatar"
              sublabel="Square image. Empty uses the header logo."
              aspectRatio="aspect-square"
              onUpload={(url) => setField("avatar", url)}
              onRemove={() => setField("avatar", "")}
            />
          </div>
        </Modal.Section>

        <Modal.Section title="Chat Window Text">
          <Input
            label="Status Message"
            placeholder="Typically replies within an hour"
            value={form.status_message}
            onChange={(e) => setField("status_message", e.target.value)}
          />
          <Input
            as="textarea"
            rows={3}
            label="Welcome Message"
            placeholder="Hello! How can we help you?"
            value={form.chat_message}
            onChange={(e) => setField("chat_message", e.target.value)}
          />
          <Input
            label="Input Placeholder"
            placeholder="Type a message..."
            value={form.placeholder}
            onChange={(e) => setField("placeholder", e.target.value)}
          />
          <ToggleSwitch
            label="Show an unread notification badge"
            enabled={form.notification}
            onChange={(value) => setField("notification", value)}
          />
        </Modal.Section>
      </div>
    </Modal>
  );
}
