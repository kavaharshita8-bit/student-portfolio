import { lazy, Suspense, useState } from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, Github, Linkedin, Mail, MapPin, Phone, Send } from 'lucide-react';
import { SectionHeading } from '../components/ui/SectionHeading';
import { TiltCard } from '../components/ui/TiltCard';

const ContactGlobe3D = lazy(() => import('../components/three/ContactGlobe3D'));

const iconMap = {
  email: Mail,
  phone: Phone,
  location: MapPin,
  linkedin: Linkedin,
  github: Github,
};

export function ContactSection({ data, isLowPower }) {
  const [formValues, setFormValues] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState('idle'); // idle | sending | sent

  const handleSubmit = (e) => {
    e.preventDefault();
    if (status !== 'idle') return;
    setStatus('sending');

    window.setTimeout(() => {
      setStatus('sent');
      window.setTimeout(() => {
        setFormValues({ name: '', email: '', message: '' });
        setStatus('idle');
      }, 3000);
    }, 1400);
  };

  return (
    <section id="contact" className="relative px-4 py-24 sm:px-8 lg:px-12">
      <div className="mx-auto max-w-6xl">
        <SectionHeading index="09 / Connect" title={data.sectionTitle} />

        <div className="grid gap-8 lg:grid-cols-12">
          {/* Left: Floating Label Glass Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65 }}
            className="lg:col-span-6"
          >
            <TiltCard maxTilt={5} className="glass-studio h-full rounded-3xl p-6 sm:p-8">
              <form id="contact-form" onSubmit={handleSubmit} className="space-y-5">
                {data.form.fields.map((field) => {
                  const value = formValues[field.name];
                  const isTextarea = field.type === 'textarea';
                  return (
                    <div key={field.name} className="relative">
                      {isTextarea ? (
                        <textarea
                          id={`contact-${field.name}`}
                          name={field.name}
                          rows={4}
                          required={field.required}
                          value={value}
                          placeholder=" "
                          onChange={(e) => setFormValues((p) => ({ ...p, [field.name]: e.target.value }))}
                          className="peer w-full rounded-2xl border border-accent-violet/20 bg-white/80 px-4 pb-3 pt-6 text-sm text-studio-text outline-none transition focus:border-accent-magenta"
                        />
                      ) : (
                        <input
                          id={`contact-${field.name}`}
                          name={field.name}
                          type={field.type}
                          required={field.required}
                          value={value}
                          placeholder=" "
                          onChange={(e) => setFormValues((p) => ({ ...p, [field.name]: e.target.value }))}
                          className="peer w-full rounded-2xl border border-accent-violet/20 bg-white/80 px-4 pb-2.5 pt-6 text-sm text-studio-text outline-none transition focus:border-accent-magenta"
                        />
                      )}
                      <label
                        htmlFor={`contact-${field.name}`}
                        className="pointer-events-none absolute left-4 top-2 text-[11px] font-medium text-accent-magenta transition-all peer-placeholder-shown:top-4 peer-placeholder-shown:text-sm peer-placeholder-shown:text-studio-muted peer-focus:top-2 peer-focus:text-[11px] peer-focus:text-accent-magenta"
                      >
                        {field.label}
                      </label>
                    </div>
                  );
                })}

                <motion.button
                  type="submit"
                  disabled={status !== 'idle'}
                  data-magnetic
                  whileTap={{ scale: 0.98 }}
                  className={`flex w-full items-center justify-center gap-2 rounded-full px-6 py-3.5 text-sm font-semibold text-white transition ${
                    status === 'sent'
                      ? 'bg-emerald-500 shadow-[0_0_24px_rgba(16,185,129,0.45)]'
                      : 'bg-studio-gradient shadow-neon-magenta hover:brightness-110'
                  }`}
                >
                  {status === 'sent' ? <CheckCircle2 className="h-4 w-4" /> : <Send className="h-4 w-4" />}
                  <span>
                    {status === 'idle' && data.form.submitLabel}
                    {status === 'sending' && data.form.sendingLabel}
                    {status === 'sent' && data.form.sentLabel}
                  </span>
                </motion.button>
              </form>
            </TiltCard>
          </motion.div>

          {/* Right: Existing Contact Details + 3D Floating Globe */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65 }}
            className="lg:col-span-6"
          >
            <TiltCard maxTilt={5} className="glass-studio flex h-full flex-col justify-between rounded-3xl p-6 sm:p-8">
              <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
                <div>
                  <h3 className="font-display text-2xl font-bold text-studio-text">{data.heading}</h3>
                  <p className="mt-2 max-w-md text-sm leading-relaxed text-studio-muted">{data.description}</p>
                </div>

                {!isLowPower && (
                  <Suspense fallback={null}>
                    <ContactGlobe3D />
                  </Suspense>
                )}
              </div>

              <ul className="mt-6 space-y-3">
                {data.details.map((item) => {
                  const Icon = iconMap[item.type] || Mail;
                  const content = (
                    <div
                      data-magnetic
                      className="flex items-center gap-3.5 rounded-2xl border border-accent-violet/15 bg-white/75 px-4 py-3 text-sm text-studio-text transition hover:border-accent-magenta/50 hover:bg-white"
                    >
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-studio-gradient text-white shadow-neon-violet">
                        <Icon className="h-4 w-4" />
                      </span>
                      <span className="break-all">{item.label}</span>
                    </div>
                  );

                  return (
                    <li key={item.id}>
                      {item.href ? (
                        <a
                          href={item.href}
                          target={item.href.startsWith('http') ? '_blank' : undefined}
                          rel={item.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                        >
                          {content}
                        </a>
                      ) : (
                        content
                      )}
                    </li>
                  );
                })}
              </ul>
            </TiltCard>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
