import React, { useState } from 'react';
import { Check, Copy, Mail } from 'lucide-react';
import { DIVISIONS } from '../../data/divisions';

export const ContactPage: React.FC = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [division, setDivision] = useState('anthrox-group');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const [copied, setCopied] = useState(false);

  const formattedDraft = `To: ANTHROX (${division})\nFrom: ${name} <${email}>\nSubject: ${subject}\n\n${message}`;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (name.trim().length < 2) {
      setError('Please enter your full name.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Please enter a valid email address.');
      return;
    }
    if (subject.trim().length < 3) {
      setError('Please provide a short subject line.');
      return;
    }
    if (message.trim().length < 15) {
      setError('Please include at least 15 characters in your message.');
      return;
    }
    setError(null);
    setSubmitted(true);
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(formattedDraft);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="mx-auto max-w-[1440px] px-4 pt-28 sm:px-6 lg:px-10">
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
        <div className="space-y-5 lg:col-span-5">
          <div className="font-mono text-[10px] tracking-[0.24em] text-[#16C784] uppercase">
            Contact &amp; Inquiries
          </div>
          <h1 className="font-display text-4xl font-semibold tracking-tight text-[#F1F5F2] sm:text-5xl">
            Connect with ANTHROX
          </h1>
          <p className="text-[15px] leading-relaxed text-[#929D96]">
            Route technical questions, research collaborations, or division inquiries using the
            validated form.
          </p>

          <div className="ax-card space-y-3 rounded-sm p-5 text-[13px] text-[#929D96]">
            <div className="font-mono text-[10px] tracking-[0.18em] text-[#55E6A5] uppercase">
              Direct Channels
            </div>
            <div>
              Founder: <span className="text-[#F1F5F2]">Abhishek Jha</span>
            </div>
            <div>
              GitHub:{' '}
              <a
                href="https://github.com/coder0010-cmd"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#16C784] hover:text-[#55E6A5]"
              >
                github.com/coder0010-cmd
              </a>
            </div>
            <p className="border-t border-[#F1F5F2]/8 pt-3 font-mono text-[10px] leading-relaxed text-[#929D96]">
              Static hosting note: This form validates locally and prepares your inquiry for
              instant copy or email dispatch — no hidden server stores your message.
            </p>
          </div>
        </div>

        <div className="ax-card rounded-sm p-6 sm:p-8 lg:col-span-7">
          {submitted ? (
            <div className="space-y-5">
              <div className="flex items-center gap-2 font-mono text-[11px] tracking-[0.18em] text-[#55E6A5] uppercase">
                <Check className="h-4 w-4 text-[#16C784]" />
                <span>Inquiry Validated &amp; Prepared</span>
              </div>
              <p className="text-[14px] text-[#929D96]">
                Your message passed all validation checks. Copy it directly or open it in your
                default mail client below.
              </p>
              <pre className="max-h-56 overflow-y-auto rounded-sm border border-[#F1F5F2]/10 bg-[#030504] p-4 font-mono text-[12px] whitespace-pre-wrap text-[#F1F5F2]">
                {formattedDraft}
              </pre>
              <div className="flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={handleCopy}
                  className="inline-flex items-center gap-2 rounded-sm bg-[#16C784] px-5 py-2.5 text-[13px] font-semibold text-[#030504] hover:bg-[#55E6A5]"
                >
                  {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
                  <span>{copied ? 'Copied' : 'Copy Inquiry'}</span>
                </button>
                <a
                  href={`mailto:?subject=${encodeURIComponent(`[ANTHROX · ${division}] ${subject}`)}&body=${encodeURIComponent(formattedDraft)}`}
                  className="inline-flex items-center gap-2 rounded-sm border border-[#F1F5F2]/20 bg-[#030504] px-5 py-2.5 text-[13px] text-[#F1F5F2] hover:border-[#16C784]"
                >
                  <Mail className="h-4 w-4 text-[#16C784]" />
                  <span>Open in Mail App</span>
                </a>
                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(false);
                    setName('');
                    setEmail('');
                    setSubject('');
                    setMessage('');
                  }}
                  className="px-4 py-2.5 font-mono text-[11px] text-[#929D96] uppercase hover:text-[#F1F5F2]"
                >
                  New Message
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="space-y-4">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <label className="space-y-1.5">
                  <span className="font-mono text-[10px] tracking-[0.16em] text-[#929D96] uppercase">
                    Name *
                  </span>
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your name"
                    className="w-full rounded-sm border border-[#F1F5F2]/14 bg-[#030504] px-3.5 py-2.5 text-[14px] text-[#F1F5F2] outline-none placeholder:text-[#929D96]/60 focus:border-[#16C784]"
                  />
                </label>
                <label className="space-y-1.5">
                  <span className="font-mono text-[10px] tracking-[0.16em] text-[#929D96] uppercase">
                    Email *
                  </span>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="w-full rounded-sm border border-[#F1F5F2]/14 bg-[#030504] px-3.5 py-2.5 text-[14px] text-[#F1F5F2] outline-none placeholder:text-[#929D96]/60 focus:border-[#16C784]"
                  />
                </label>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <label className="space-y-1.5">
                  <span className="font-mono text-[10px] tracking-[0.16em] text-[#929D96] uppercase">
                    Division Routing
                  </span>
                  <select
                    value={division}
                    onChange={(e) => setDivision(e.target.value)}
                    className="w-full rounded-sm border border-[#F1F5F2]/14 bg-[#030504] px-3.5 py-2.5 text-[14px] text-[#F1F5F2] outline-none focus:border-[#16C784]"
                  >
                    <option value="anthrox-group">ANTHROX Group (General)</option>
                    {DIVISIONS.map((d) => (
                      <option key={d.id} value={d.id}>
                        {d.number} · {d.name}
                      </option>
                    ))}
                  </select>
                </label>
                <label className="space-y-1.5">
                  <span className="font-mono text-[10px] tracking-[0.16em] text-[#929D96] uppercase">
                    Subject *
                  </span>
                  <input
                    type="text"
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    placeholder="Topic of inquiry"
                    className="w-full rounded-sm border border-[#F1F5F2]/14 bg-[#030504] px-3.5 py-2.5 text-[14px] text-[#F1F5F2] outline-none placeholder:text-[#929D96]/60 focus:border-[#16C784]"
                  />
                </label>
              </div>

              <label className="block space-y-1.5">
                <span className="font-mono text-[10px] tracking-[0.16em] text-[#929D96] uppercase">
                  Message *
                </span>
                <textarea
                  rows={5}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Share context about your inquiry..."
                  className="w-full rounded-sm border border-[#F1F5F2]/14 bg-[#030504] px-3.5 py-2.5 text-[14px] text-[#F1F5F2] outline-none placeholder:text-[#929D96]/60 focus:border-[#16C784]"
                />
              </label>

              {error && (
                <div
                  role="alert"
                  className="rounded-sm border border-red-500/40 bg-red-950/30 px-3.5 py-2 text-[12px] text-red-200"
                >
                  {error}
                </div>
              )}

              <button
                type="submit"
                className="rounded-sm bg-[#16C784] px-6 py-3 text-[13px] font-semibold tracking-wide text-[#030504] transition-colors hover:bg-[#55E6A5]"
              >
                Validate &amp; Prepare Inquiry
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};
