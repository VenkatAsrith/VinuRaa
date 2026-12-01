import { useState, type FormEvent } from 'react';
import { ArrowUpRight, Mail, MessageCircle, Phone, Linkedin, AlertCircle } from 'lucide-react';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import { AnimatedText } from '../components/AnimatedText';
import { Reveal } from '../components/Reveal';
import { SITE_INFO } from '../data/navigation';
import { TEAM_MEMBERS } from '../data/team';
import { buildMailtoUrl, buildWhatsAppUrl } from '../utils/contactLinks';

export function Contact() {
  useDocumentMeta({
    title: 'Contact VINURA — Workshops, Tutoring & Collaborations',
    description:
      'Contact VINURA via phone, WhatsApp, or email to organise an institutional workshop or discuss technical tutoring.',
    canonicalPath: '/contact',
  });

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
    <div>
      <section className="bg-[#0B0B0B] py-16 text-[#F4F1EC] sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <Reveal immediate>
            <p className="font-mono-label flex items-center gap-2 text-xs text-[#B52F32]">
              <span>✦</span>
              <span>Contact VINURA</span>
            </p>
          </Reveal>

          <AnimatedText
            as="h1"
            immediate
            text="Let's start a practical learning conversation."
            highlightWords={['practical']}
            className="font-display mt-6 max-w-4xl text-4xl font-extrabold leading-[0.95] tracking-[-0.05em] sm:text-6xl lg:text-7xl"
          />

          <div className="mt-14 grid gap-10 lg:grid-cols-12">
            {/* Direct Contact Channels */}
            <Reveal className="space-y-6 lg:col-span-5">
              <div className="border border-white/15 bg-[#141211] p-6">
                <p className="font-mono-label text-[10px] text-[#B52F32]">Direct Channels</p>
                <ul className="mt-5 space-y-5">
                  <li>
                    <a
                      href={SITE_INFO.phoneHref}
                      className="group flex items-center justify-between border-b border-white/10 pb-4"
                    >
                      <div className="flex items-center gap-3">
                        <Phone className="h-4 w-4 text-[#B52F32]" aria-hidden="true" />
                        <div>
                          <p className="font-mono-label text-[10px] text-[#B8B5B0]">Phone</p>
                          <p className="mt-0.5 font-semibold text-[#F4F1EC]">
                            {SITE_INFO.phoneDisplay}
                          </p>
                        </div>
                      </div>
                      <ArrowUpRight className="h-4 w-4 text-[#B8B5B0] group-hover:text-[#B52F32]" aria-hidden="true" />
                    </a>
                  </li>

                  <li>
                    <a
                      href={SITE_INFO.whatsappHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex items-center justify-between border-b border-white/10 pb-4"
                    >
                      <div className="flex items-center gap-3">
                        <MessageCircle className="h-4 w-4 text-[#B52F32]" aria-hidden="true" />
                        <div>
                          <p className="font-mono-label text-[10px] text-[#B8B5B0]">WhatsApp</p>
                          <p className="mt-0.5 font-semibold text-[#F4F1EC]">
                            Chat directly on WhatsApp
                          </p>
                        </div>
                      </div>
                      <ArrowUpRight className="h-4 w-4 text-[#B8B5B0] group-hover:text-[#B52F32]" aria-hidden="true" />
                    </a>
                  </li>

                  <li>
                    <a
                      href={SITE_INFO.emailHref}
                      className="group flex items-center justify-between pb-1"
                    >
                      <div className="flex items-center gap-3">
                        <Mail className="h-4 w-4 text-[#B52F32]" aria-hidden="true" />
                        <div>
                          <p className="font-mono-label text-[10px] text-[#B8B5B0]">Email</p>
                          <p className="mt-0.5 break-all font-semibold text-[#F4F1EC]">
                            {SITE_INFO.email}
                          </p>
                        </div>
                      </div>
                      <ArrowUpRight className="h-4 w-4 text-[#B8B5B0] group-hover:text-[#B52F32]" aria-hidden="true" />
                    </a>
                  </li>
                </ul>
              </div>

              <div className="border border-white/15 bg-[#141211] p-6">
                <p className="font-mono-label text-[10px] text-[#B52F32]">Team LinkedIn</p>
                <div className="mt-4 space-y-3">
                  {TEAM_MEMBERS.map((member) => (
                    <a
                      key={member.id}
                      href={member.linkedinUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex min-h-[40px] items-center justify-between text-sm text-[#F4F1EC] hover:text-[#B52F32]"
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
            <Reveal delay={0.12} className="border border-black/15 bg-[#F4F1EC] p-7 text-[#0B0B0B] sm:p-9 lg:col-span-7">
              <p className="font-mono-label text-xs text-[#B52F32]">Direct Message Composer</p>
              <h2 className="font-display mt-2 text-2xl font-extrabold tracking-tight sm:text-3xl">
                Send a note via WhatsApp or Email.
              </h2>

              <form onSubmit={handleCompose} noValidate className="mt-6 space-y-5">
                <div>
                  <label htmlFor="contact-name" className="font-mono-label block text-[11px]">
                    Your Name *
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Student, faculty member, or coordinator name"
                    className="mt-2 w-full border border-black/20 bg-white px-3.5 py-2.5 text-sm focus:border-[#B52F32] focus:outline-none"
                  />
                </div>

                <div>
                  <label htmlFor="contact-topic" className="font-mono-label block text-[11px]">
                    Enquiry Type
                  </label>
                  <select
                    id="contact-topic"
                    value={topic}
                    onChange={(e) => setTopic(e.target.value)}
                    className="mt-2 w-full border border-black/20 bg-white px-3.5 py-2.5 text-sm focus:border-[#B52F32] focus:outline-none"
                  >
                    <option>Workshop / Institutional Enquiry</option>
                    <option>Tutoring &amp; Student Mentorship</option>
                    <option>AI Bootcamp / Awareness Session</option>
                    <option>General Collaboration</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="contact-message" className="font-mono-label block text-[11px]">
                    Message *
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Share your college/institution, learning goals, or questions."
                    className="mt-2 w-full border border-black/20 bg-white px-3.5 py-2.5 text-sm focus:border-[#B52F32] focus:outline-none"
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
                  className="font-mono-label inline-flex cursor-pointer items-center gap-2 bg-[#0B0B0B] px-6 py-3.5 text-xs font-medium text-[#F4F1EC] transition-colors hover:bg-[#B52F32]"
                >
                  <span>Prepare Message</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </button>

                {readyPayload && (
                  <div className="border border-black/15 bg-[#EAE4DA] p-4">
                    <p className="text-xs text-[#4A4742]">
                      Your message is formatted and ready. Choose how you would like to send it:
                    </p>
                    <div className="mt-3 flex flex-wrap gap-3">
                      <a
                        href={buildWhatsAppUrl(readyPayload)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-mono-label inline-flex items-center gap-2 bg-[#B52F32] px-5 py-3 text-xs text-[#F4F1EC]"
                      >
                        <MessageCircle className="h-4 w-4" aria-hidden="true" />
                        <span>Open in WhatsApp</span>
                      </a>
                      <a
                        href={buildMailtoUrl(`${topic} — ${name.trim()}`, readyPayload)}
                        className="font-mono-label inline-flex items-center gap-2 border border-black/25 bg-white px-5 py-3 text-xs text-[#0B0B0B]"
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
    </div>
  );
}
