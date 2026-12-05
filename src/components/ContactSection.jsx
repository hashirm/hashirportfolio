import { useState } from 'react';
import { Mail, MapPin, Phone, Send } from 'lucide-react';
import { trackEvent } from '../utils/analytics';

const FORMSUBMIT_ENDPOINT = 'https://formsubmit.co/ajax/muhammadhashir752@gmail.com';
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function ContactSection() {
  const [form, setForm] = useState({ name: '', email: '', message: '', honey: '' });
  const [status, setStatus] = useState(null);
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (submitting) return;

    const name = form.name.trim();
    const email = form.email.trim();
    const message = form.message.trim();

    if (!name || !email || !message) {
      setStatus({ type: 'error', text: 'Please fill out all fields before sending.' });
      return;
    }

    if (!EMAIL_REGEX.test(email)) {
      setStatus({ type: 'error', text: 'Please enter a valid email address.' });
      return;
    }

    setSubmitting(true);
    setStatus(null);

    try {
      const response = await fetch(FORMSUBMIT_ENDPOINT, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          name,
          email,
          message,
          _replyto: email,
          _subject: `New Portfolio Message from ${name}`,
          _template: 'table',
          _captcha: 'false',
          _honey: form.honey,
        }),
      });

      const data = await response.json().catch(() => ({}));
      if (!response.ok || data.success === 'false' || data.success === false) {
        throw new Error(data.message || 'Failed to send message.');
      }

      setForm({ name: '', email: '', message: '', honey: '' });
      setStatus({
        type: 'success',
        text: 'Thank you! Your message has been sent successfully.',
      });
      trackEvent('contact_form_submit', { status: 'success' });
    } catch {
      setStatus({
        type: 'error',
        text: 'Could not send right now. Please try again or email muhammadhashir752@gmail.com directly.',
      });
      trackEvent('contact_form_submit', { status: 'error' });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section className="h-full w-full overflow-y-auto bg-[#2c2d2f] custom-scroll">
      <div className="mx-auto max-w-[1040px] px-6 sm:px-10 pt-12 pb-12">
        {/* Page Heading */}
        <div className="mb-12 flex items-center justify-between border-b border-dashed border-white/20 pb-3">
          <h2 className="text-[32px] sm:text-[36px] font-bold tracking-[1.5px]" style={{ color: 'var(--accent)' }}>
            Contact Me.
          </h2>
          <Mail className="w-9 h-9" style={{ color: 'var(--accent)' }} strokeWidth={1.5} />
        </div>

        {/* Contact Form */}
        <div className="mx-auto max-w-2xl mb-16">
          <div className="mb-10 text-center">
            <h3 className="watson-subheading">Let&apos;s Talk</h3>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6" noValidate>
            {/* Hidden honeypot field for spam protection */}
            <input
              type="text"
              name="_honey"
              value={form.honey}
              onChange={(e) => setForm({ ...form, honey: e.target.value })}
              tabIndex={-1}
              autoComplete="off"
              className="hidden"
              aria-hidden="true"
            />
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <label htmlFor="cf-name" className="mb-1.5 block text-[13px] font-medium text-[#cccccc]">
                  Name
                </label>
                <input
                  id="cf-name"
                  type="text"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="Your Name"
                  className="w-full border-2 border-[#666] bg-transparent px-4 py-2.5 text-white placeholder-[#777] focus:border-[var(--accent)] focus:outline-none transition-colors"
                />
              </div>

              <div>
                <label htmlFor="cf-email" className="mb-1.5 block text-[13px] font-medium text-[#cccccc]">
                  Email
                </label>
                <input
                  id="cf-email"
                  type="email"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  placeholder="you@example.com"
                  className="w-full border-2 border-[#666] bg-transparent px-4 py-2.5 text-white placeholder-[#777] focus:border-[var(--accent)] focus:outline-none transition-colors"
                />
              </div>
            </div>

            <div>
              <label htmlFor="cf-message" className="mb-1.5 block text-[13px] font-medium text-[#cccccc]">
                How can I help you?
              </label>
              <textarea
                id="cf-message"
                rows={5}
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                placeholder="Write your message..."
                className="w-full resize-none border-2 border-[#666] bg-transparent px-4 py-2.5 text-white placeholder-[#777] focus:border-[var(--accent)] focus:outline-none transition-colors"
              />
            </div>

            {status && (
              <p
                className={`text-center text-[14px] ${
                  status.type === 'error' ? 'text-red-400' : 'text-emerald-400'
                }`}
              >
                {status.text}
              </p>
            )}

            <div className="text-center pt-2">
              <button
                type="submit"
                disabled={submitting}
                className="btn-watson disabled:opacity-60 disabled:cursor-not-allowed"
              >
                {submitting ? 'Sending...' : 'Send Message'}
              </button>
            </div>
          </form>
        </div>

        {/* Contact Info Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center mb-12">
          <div className="flex flex-col items-center">
            <Send className="w-8 h-8 mb-3" style={{ color: 'var(--accent)' }} strokeWidth={1.6} />
            <h5 className="text-[16px] font-medium text-white">
              <a
                href="mailto:muhammadhashir752@gmail.com"
                className="hover:text-[var(--accent)] transition-colors"
              >
                muhammadhashir752@gmail.com
              </a>
            </h5>
          </div>

          <div className="flex flex-col items-center">
            <MapPin className="w-8 h-8 mb-3" style={{ color: 'var(--accent)' }} strokeWidth={1.6} />
            <h5 className="text-[16px] font-medium text-white">Islamabad, Pakistan</h5>
          </div>

          <div className="flex flex-col items-center">
            <Phone className="w-8 h-8 mb-3" style={{ color: 'var(--accent)' }} strokeWidth={1.6} />
            <h5 className="text-[16px] font-medium text-white">(+92) 336 9868965 / (+92) 303 8308499</h5>
          </div>
        </div>
      </div>

      {/* Lazy-Loaded Google Map */}
      <div className="w-full h-[260px] bg-[#17181B]">
        <iframe
          title="Islamabad Location Map"
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3224.1116302330693!2d73.05271303356562!3d33.71967844315822!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x38dfbf0c1fb69225%3A0xc9b91a59fa609fc0!2sHQ!5e0!3m2!1sen!2sqa!4v1736825459782!5m2!1sen!2sqa"
          width="100%"
          height="100%"
          style={{ border: 0 }}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          allowFullScreen
        />
      </div>
    </section>
  );
}
