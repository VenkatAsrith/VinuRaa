import { useState, type FormEvent } from 'react';
import { ArrowUpRight, Mail, MessageCircle, Phone, Linkedin, AlertCircle } from 'lucide-react';
import { SectionHeading } from '../components/SectionHeading';
import { Reveal } from '../components/Reveal';
import { SITE_INFO } from '../data/navigation';
import { TEAM_MEMBERS } from '../data/team';
import { buildMailtoUrl, buildWhatsAppUrl } from '../utils/contactLinks';

export function ContactSection() {
  const [name, setName] = useState('');
  const [topic, setTopic] = useState('Workshop / Institutional Enquiry');
  const [message, setMessage] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [readyPayload, setReadyPayload] = useState<string | null>(null);

  const handleCompose = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !message.trim()) {
      setError('Please enter your name and a brief message before preparing your enquiry.');
      setReadyPayload(null);
      return;
    }
    setError(null);
    setReadyPayload(
      `Hello VINURA Team,\n\nName: ${name.trim()}\nTopic: ${topic}\n\n${message.trim()}`
    );
  };

  return (
    <section
      id="contact"
      className="border-t border-black/15 bg-[#F4F1EC] py-16 text-[#0B0B0B] sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-8">
        <SectionHeading
          eyebrow="Contact Us"
          title="Reach VINURA directly for workshops or learning support."
          highlightWords={['directly']}
          description="Connect with our team by phone, WhatsApp, email, or LinkedIn—whether you represent an institution or are a student starting out."
          theme="light"
        />

        <div className="mt-12 grid gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Direct Channels + Team LinkedIn */}
          <Reveal className="space-y-6 lg:col-span-5">
            <div className="border border-black/15 bg-white p-6">
              <p className="font-mono-label text-[10px] text-[#B52F32]">Direct Channels</p>
              <ul className="mt-5 space-y-4">
                <li>
                  <a
                    href={SITE_INFO.phoneHref}
                    className="group flex min-h-[48px] items-center justify-between border-b border-black/10 pb-4"
                  >
                    <div className="flex items-center gap-3">
                      <Phone className="h-4 w-4 text-[#B52F32]" aria-hidden="true" />
                      <div>
                        <p className="font-mono-label text-[10px] text-[#5D5A56]">Phone</p>
                        <p className="mt-0.5 text-sm font-semibold text-[#0B0B0B]">
                          {SITE_INFO.phoneDisplay}
                        </p>
                      </div>
                    </div>
                    <ArrowUpRight className="h-4 w-4 text-[#5D5A56] group-hover:text-[#B52F32]" aria-hidden="true" />
                  </a>
                </li>

                <li>
                  <a
                    href={SITE_INFO.whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex min-h-[48px] items-center justify-between border-b border-black/10 pb-4"
                  >
                    <div className="flex items-center gap-3">
                      <MessageCircle className="h-4 w-4 text-[#B52F32]" aria-hidden="true" />
                      <div>
                        <p className="font-mono-label text-[10px] text-[#5D5A56]">WhatsApp</p>
                        <p className="mt-0.5 text-sm font-semibold text-[#0B0B0B]">
                          Chat directly on WhatsApp
                        </p>
                      </div>
                    </div>
                    <ArrowUpRight className="h-4 w-4 text-[#5D5A56] group-hover:text-[#B52F32]" aria-hidden="true" />
                  </a>
                </li>

                <li>
                  <a
                    href={SITE_INFO.emailHref}
                    className="group flex min-h-[48px] items-center justify-between pb-1"
                  >
                    <div className="flex items-center gap-3">
                      <Mail className="h-4 w-4 text-[#B52F32]" aria-hidden="true" />
                      <div>
                        <p className="font-mono-label text-[10px] text-[#5D5A56]">Email</p>
                        <p className="mt-0.5 break-all text-sm font-semibold text-[#0B0B0B]">
                          {SITE_INFO.email}
                        </p>
                      </div>
                    </div>
                    <ArrowUpRight className="h-4 w-4 text-[#5D5A56] group-hover:text-[#B52F32]" aria-hidden="true" />
                  </a>
                </li>
              </ul>
            </div>

            <div className="border border-black/15 bg-[#EAE4DA]/70 p-6">
              <p className="font-mono-label text-[10px] text-[#B52F32]">Founders on LinkedIn</p>
              <div className="mt-4 space-y-3">
                {TEAM_MEMBERS.map((member) => (
                  <a
                    key={member.id}
                    href={member.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex min-h-[40px] items-center justify-between border-b border-black/10 pb-2.5 text-sm font-medium text-[#0B0B0B] last:border-0 last:pb-0 hover:text-[#B52F32]"
                  >
                    <span className="inline-flex items-center gap-2">
                      <Linkedin className="h-4 w-4 text-[#B52F32]" aria-hidden="true" />
                      <span>{member.name}</span>
                    </span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                ))}
              </div>
            </div>
          </Reveal>

          {/* Quick Message Composer */}
          <Reveal delay={0.1} className="border border-black/15 bg-white p-6 sm:p-9 lg:col-span-7">
            <p className="font-mono-label text-xs text-[#B52F32]">Send a Message</p>
            <h3 className="font-display mt-2 text-2xl font-extrabold tracking-tight sm:text-3xl">
              Quick Enquiry via WhatsApp or Email
            </h3>

            <form onSubmit={handleCompose} noValidate className="mt-6 space-y-5">
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="home-contact-name" className="font-mono-label block text-[11px]">
                    Your Name *
                  </label>
                  <input
                    id="home-contact-name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Student, faculty, or coordinator name"
                    className="mt-2 min-h-[44px] w-full border border-black/20 bg-[#F4F1EC] px-3.5 py-2.5 text-sm focus:border-[#B52F32] focus:outline-none"
                  />
                </div>

                <div>
                  <label htmlFor="home-contact-topic" className="font-mono-label block text-[11px]">
                    Enquiry Type
                  </label>
                  <select
                    id="home-contact-topic"
                    value={topic}
                    onChange={(e) => setTopic(e.target.value)}
                    className="mt-2 min-h-[44px] w-full border border-black/20 bg-[#F4F1EC] px-3.5 py-2.5 text-sm focus:border-[#B52F32] focus:outline-none"
                  >
                    <option>Workshop / Institutional Enquiry</option>
                    <option>Tutoring &amp; Student Mentorship</option>
                    <option>AI Bootcamp / Awareness Session</option>
                    <option>General Collaboration</option>
                  </select>
                </div>
              </div>

              <div>
                <label htmlFor="home-contact-message" className="font-mono-label block text-[11px]">
                  Message *
                </label>
                <textarea
                  id="home-contact-message"
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Share your college/institution, preferred workshop topic, or learning goals."
                  className="mt-2 w-full border border-black/20 bg-[#F4F1EC] px-3.5 py-2.5 text-sm focus:border-[#B52F32] focus:outline-none"
                />
              </div>

              {error && (
                <p className="flex items-center gap-1.5 text-xs text-[#B52F32]">
                  <AlertCircle className="h-4 w-4" aria-hidden="true" />
                  <span>{error}</span>
                </p>
              )}

              <button
                type="submit"
                className="font-mono-label inline-flex min-h-[48px] w-full cursor-pointer items-center justify-center gap-2 bg-[#0B0B0B] px-6 py-3.5 text-xs font-medium text-[#F4F1EC] transition-colors hover:bg-[#B52F32] sm:w-auto"
              >
                <span>Prepare Enquiry</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </button>

              {readyPayload && (
                <div className="border border-black/15 bg-[#EAE4DA] p-4">
                  <p className="text-xs text-[#4A4742]">
                    Your message is formatted and ready. Choose how to send it:
                  </p>
                  <div className="mt-3 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                    <a
                      href={buildWhatsAppUrl(readyPayload)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-mono-label inline-flex min-h-[44px] items-center justify-center gap-2 bg-[#B52F32] px-5 py-3 text-xs text-[#F4F1EC]"
                    >
                      <MessageCircle className="h-4 w-4" aria-hidden="true" />
                      <span>Open in WhatsApp</span>
                    </a>
                    <a
                      href={buildMailtoUrl(`${topic} — ${name.trim()}`, readyPayload)}
                      className="font-mono-label inline-flex min-h-[44px] items-center justify-center gap-2 border border-black/25 bg-white px-5 py-3 text-xs text-[#0B0B0B]"
                    >
                      <Mail className="h-4 w-4" aria-hidden="true" />
                      <span>Open Email Client</span>
                    </a>
                  </div>
                </div>
              )}
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
