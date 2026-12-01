import { useState, type FormEvent } from 'react';
import { ArrowUpRight, CheckCircle2, Mail, MessageCircle, AlertCircle } from 'lucide-react';
import { WORKSHOP_TOPIC_OPTIONS } from '../data/workshops';
import { buildMailtoUrl, buildWhatsAppUrl } from '../utils/contactLinks';

interface WorkshopEnquiryState {
  institutionName: string;
  contactName: string;
  designation: string;
  phone: string;
  email: string;
  studentCount: string;
  topic: string;
  requirements: string;
}

const INITIAL_STATE: WorkshopEnquiryState = {
  institutionName: '',
  contactName: '',
  designation: '',
  phone: '',
  email: '',
  studentCount: '',
  topic: WORKSHOP_TOPIC_OPTIONS[0],
  requirements: '',
};

type FormErrors = Partial<Record<keyof WorkshopEnquiryState, string>>;

export function ContactForm({ defaultTopic }: { defaultTopic?: string }) {
  const [form, setForm] = useState<WorkshopEnquiryState>({
    ...INITIAL_STATE,
    topic: defaultTopic ?? WORKSHOP_TOPIC_OPTIONS[0],
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [preparedMessage, setPreparedMessage] = useState<string | null>(null);

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (!form.institutionName.trim()) next.institutionName = 'Please enter the institution or college name.';
    if (!form.contactName.trim()) next.contactName = 'Please enter the contact person’s name.';
    if (!form.designation.trim()) next.designation = 'Please enter a role or designation.';
    const digits = form.phone.replace(/\D/g, '');
    if (digits.length < 10) next.phone = 'Please enter a valid 10-digit phone or WhatsApp number.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    const count = Number(form.studentCount);
    if (!form.studentCount.trim() || Number.isNaN(count) || count < 1) {
      next.studentCount = 'Please enter an estimated number of students.';
    }
    if (!form.topic.trim()) next.topic = 'Please select a preferred workshop topic.';
    return next;
  };

  const formatSummaryText = (data: WorkshopEnquiryState): string => {
    return [
      'Hello VINURA Team,',
      'We would like to enquire about organising a workshop at our institution.',
      '',
      `Institution: ${data.institutionName.trim()}`,
      `Contact Person: ${data.contactName.trim()} (${data.designation.trim()})`,
      `Phone: ${data.phone.trim()}`,
      `Email: ${data.email.trim()}`,
      `Estimated Students: ${data.studentCount.trim()}`,
      `Preferred Topic: ${data.topic.trim()}`,
      data.requirements.trim() ? `Additional Requirements: ${data.requirements.trim()}` : '',
    ]
      .filter(Boolean)
      .join('\n');
  };

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      setPreparedMessage(null);
      return;
    }

    const message = formatSummaryText(form);
    setPreparedMessage(message);
  };

  const whatsappHref = preparedMessage ? buildWhatsAppUrl(preparedMessage) : '#';
  const mailtoHref = preparedMessage
    ? buildMailtoUrl(`Workshop Enquiry — ${form.institutionName.trim()}`, preparedMessage)
    : '#';

  const inputBase =
    'mt-2 w-full border border-black/20 bg-[#F4F1EC] px-3.5 py-2.5 text-sm text-[#0B0B0B] placeholder:text-[#5D5A56]/70 focus:border-[#B52F32] focus:outline-none';

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="institutionName" className="font-mono-label block text-[11px] text-[#0B0B0B]">
            Institution Name *
          </label>
          <input
            id="institutionName"
            name="institutionName"
            type="text"
            value={form.institutionName}
            onChange={(e) => setForm((p) => ({ ...p, institutionName: e.target.value }))}
            placeholder="e.g., Government Polytechnic, Sangareddy"
            className={inputBase}
            aria-invalid={Boolean(errors.institutionName)}
          />
          {errors.institutionName && (
            <p className="mt-1.5 flex items-center gap-1 text-xs text-[#B52F32]">
              <AlertCircle className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{errors.institutionName}</span>
            </p>
          )}
        </div>

        <div>
          <label htmlFor="contactName" className="font-mono-label block text-[11px] text-[#0B0B0B]">
            Contact Person’s Name *
          </label>
          <input
            id="contactName"
            name="contactName"
            type="text"
            value={form.contactName}
            onChange={(e) => setForm((p) => ({ ...p, contactName: e.target.value }))}
            placeholder="Full name"
            className={inputBase}
            aria-invalid={Boolean(errors.contactName)}
          />
          {errors.contactName && (
            <p className="mt-1.5 flex items-center gap-1 text-xs text-[#B52F32]">
              <AlertCircle className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{errors.contactName}</span>
            </p>
          )}
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="designation" className="font-mono-label block text-[11px] text-[#0B0B0B]">
            Designation *
          </label>
          <input
            id="designation"
            name="designation"
            type="text"
            value={form.designation}
            onChange={(e) => setForm((p) => ({ ...p, designation: e.target.value }))}
            placeholder="e.g., Principal / HOD / Faculty Coordinator"
            className={inputBase}
            aria-invalid={Boolean(errors.designation)}
          />
          {errors.designation && (
            <p className="mt-1.5 flex items-center gap-1 text-xs text-[#B52F32]">
              <AlertCircle className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{errors.designation}</span>
            </p>
          )}
        </div>

        <div>
          <label htmlFor="phone" className="font-mono-label block text-[11px] text-[#0B0B0B]">
            Phone Number *
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
            value={form.phone}
            onChange={(e) => setForm((p) => ({ ...p, phone: e.target.value }))}
            placeholder="+91 98765 43210"
            className={inputBase}
            aria-invalid={Boolean(errors.phone)}
          />
          {errors.phone && (
            <p className="mt-1.5 flex items-center gap-1 text-xs text-[#B52F32]">
              <AlertCircle className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{errors.phone}</span>
            </p>
          )}
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="email" className="font-mono-label block text-[11px] text-[#0B0B0B]">
            Email *
          </label>
          <input
            id="email"
            name="email"
            type="email"
            value={form.email}
            onChange={(e) => setForm((p) => ({ ...p, email: e.target.value }))}
            placeholder="coordinator@institution.edu.in"
            className={inputBase}
            aria-invalid={Boolean(errors.email)}
          />
          {errors.email && (
            <p className="mt-1.5 flex items-center gap-1 text-xs text-[#B52F32]">
              <AlertCircle className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{errors.email}</span>
            </p>
          )}
        </div>

        <div>
          <label htmlFor="studentCount" className="font-mono-label block text-[11px] text-[#0B0B0B]">
            Number of Students *
          </label>
          <input
            id="studentCount"
            name="studentCount"
            type="number"
            min={1}
            value={form.studentCount}
            onChange={(e) => setForm((p) => ({ ...p, studentCount: e.target.value }))}
            placeholder="e.g., 60"
            className={inputBase}
            aria-invalid={Boolean(errors.studentCount)}
          />
          {errors.studentCount && (
            <p className="mt-1.5 flex items-center gap-1 text-xs text-[#B52F32]">
              <AlertCircle className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{errors.studentCount}</span>
            </p>
          )}
        </div>
      </div>

      <div>
        <label htmlFor="topic" className="font-mono-label block text-[11px] text-[#0B0B0B]">
          Preferred Workshop Topic *
        </label>
        <select
          id="topic"
          name="topic"
          value={form.topic}
          onChange={(e) => setForm((p) => ({ ...p, topic: e.target.value }))}
          className={inputBase}
          aria-invalid={Boolean(errors.topic)}
        >
          {WORKSHOP_TOPIC_OPTIONS.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
        {errors.topic && (
          <p className="mt-1.5 flex items-center gap-1 text-xs text-[#B52F32]">
            <AlertCircle className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{errors.topic}</span>
          </p>
        )}
      </div>

      <div>
        <label htmlFor="requirements" className="font-mono-label block text-[11px] text-[#0B0B0B]">
          Additional Requirements
        </label>
        <textarea
          id="requirements"
          name="requirements"
          rows={4}
          value={form.requirements}
          onChange={(e) => setForm((p) => ({ ...p, requirements: e.target.value }))}
          placeholder="Preferred dates, student branch/department, projector or lab availability, or specific goals."
          className={inputBase}
        />
      </div>

      <div className="flex flex-col gap-3 border-t border-black/15 pt-5 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-xs text-[#5D5A56]">
          Submitting validates your details and prepares a direct WhatsApp or Email enquiry to VINURA (no automated server storage).
        </p>
        <button
          type="submit"
          className="font-mono-label inline-flex shrink-0 cursor-pointer items-center justify-center gap-2 bg-[#0B0B0B] px-6 py-3.5 text-xs font-medium text-[#F4F1EC] transition-colors hover:bg-[#B52F32]"
        >
          <span>Prepare Workshop Enquiry</span>
          <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>

      {preparedMessage && (
        <div
          role="status"
          className="border border-[#0B0B0B]/20 bg-[#EAE4DA] p-5 text-[#0B0B0B]"
        >
          <div className="flex items-start gap-2.5">
            <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#B52F32]" aria-hidden="true" />
            <div>
              <h4 className="font-display text-lg font-bold tracking-tight">
                Enquiry ready to send
              </h4>
              <p className="mt-1 text-xs leading-relaxed text-[#5D5A56]">
                Because this site runs statically without a remote form backend, send your validated enquiry directly via WhatsApp or Email below so our team receives it immediately.
              </p>
            </div>
          </div>

          <div className="mt-4 flex flex-wrap gap-3">
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="font-mono-label inline-flex items-center gap-2 bg-[#B52F32] px-5 py-3 text-xs font-medium text-[#F4F1EC] transition-colors hover:bg-[#7F1D20]"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              <span>Send via WhatsApp</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>

            <a
              href={mailtoHref}
              className="font-mono-label inline-flex items-center gap-2 border border-[#0B0B0B]/30 bg-[#F4F1EC] px-5 py-3 text-xs font-medium text-[#0B0B0B] transition-colors hover:border-[#0B0B0B]"
            >
              <Mail className="h-4 w-4" aria-hidden="true" />
              <span>Send via Email</span>
            </a>
          </div>
        </div>
      )}
    </form>
  );
}
