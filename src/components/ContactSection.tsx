import { useState, type FormEvent } from 'react';
import { Check, Send } from 'lucide-react';
import { SERVICE_DISCIPLINES } from '../data/portfolioData';
import {
  validateCommissionBrief,
  type CommissionValidationErrors,
} from '../utils/contactValidation';

interface SubmittedReceipt {
  name: string;
  email: string;
  discipline: string;
  referenceCode: string;
}

export function ContactSection() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [discipline, setDiscipline] = useState('Branding');
  const [brief, setBrief] = useState('');
  const [errors, setErrors] = useState<CommissionValidationErrors>({});
  const [submitted, setSubmitted] = useState<SubmittedReceipt | null>(null);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const result = validateCommissionBrief({ name, email, discipline, brief });
    if (!result.valid) {
      setErrors(result.errors);
      return;
    }
    setErrors({});
    const code = `VX-${String(Math.floor(1000 + (name.length * 137) % 8999))}`;
    setSubmitted({
      name: name.trim(),
      email: email.trim(),
      discipline,
      referenceCode: code,
    });
  };

  const handleReset = () => {
    setSubmitted(null);
    setName('');
    setEmail('');
    setDiscipline('Branding');
    setBrief('');
    setErrors({});
  };

  return (
    <section
      id="contact"
      data-section="contact"
      className="relative z-10 min-h-screen flex flex-col justify-between px-6 pt-28 pb-12 md:px-12"
    >
      <div className="mx-auto w-full max-w-[1360px] my-auto grid gap-12 lg:grid-cols-12 items-center">
        <div className="lg:col-span-6 space-y-6 bg-[#1d1a1b]/88 border border-white/10 p-6 md:p-10">
          <p className="font-mono-tabular text-xs tracking-widest text-[#6DBE45]">
            06. Commission & Collaboration
          </p>
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-white leading-[1.05] text-balance">
            LET&apos;S CREATE SOMETHING UNEXPECTED.
          </h2>
          <p className="text-base leading-relaxed text-white/75 max-w-xl">
            Available for select brand worlds, exhibition identities, kinetic 3D
            art direction, and experimental visual systems worldwide.
          </p>

          {submitted ? (
            <div
              data-testid="commission-confirmation"
              className="border border-[#6DBE45]/60 bg-[#142B17]/85 p-6 space-y-4"
            >
              <div className="flex items-center gap-3 text-[#BBDDAA]">
                <Check className="h-5 w-5 text-[#6DBE45] shrink-0" aria-hidden="true" />
                <span className="font-display text-lg font-bold text-white">
                  Commission Brief Received
                </span>
              </div>
              <p className="text-sm leading-relaxed text-white/85">
                Thank you, {submitted.name}. Your {submitted.discipline} inquiry has
                been logged under reference{' '}
                <span className="font-mono-tabular text-[#6DBE45]">
                  {submitted.referenceCode}
                </span>{' '}
                and a studio response will be sent to {submitted.email}.
              </p>
              <button
                type="button"
                onClick={handleReset}
                className="min-h-[40px] border border-white/25 px-4 py-2 text-xs font-medium text-white hover:border-[#6DBE45] hover:text-[#BBDDAA] transition-colors cursor-pointer"
              >
                Send Another Inquiry
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-xs font-medium text-[#BBDDAA] mb-1.5"
                  >
                    Name or Studio
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Aria Lindqvist"
                    aria-invalid={Boolean(errors.name)}
                    className="w-full min-h-[44px] border border-white/20 bg-[#231F20] px-3.5 py-2.5 text-sm text-white placeholder:text-white/35 focus:border-[#6DBE45] focus:outline-none"
                  />
                  {errors.name && (
                    <p role="alert" className="mt-1.5 text-xs text-rose-400">
                      {errors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-xs font-medium text-[#BBDDAA] mb-1.5"
                  >
                    Email Address
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="studio@domain.com"
                    aria-invalid={Boolean(errors.email)}
                    className="w-full min-h-[44px] border border-white/20 bg-[#231F20] px-3.5 py-2.5 text-sm text-white placeholder:text-white/35 focus:border-[#6DBE45] focus:outline-none"
                  />
                  {errors.email && (
                    <p role="alert" className="mt-1.5 text-xs text-rose-400">
                      {errors.email}
                    </p>
                  )}
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-discipline"
                  className="block text-xs font-medium text-[#BBDDAA] mb-1.5"
                >
                  Primary Discipline
                </label>
                <select
                  id="contact-discipline"
                  name="discipline"
                  value={discipline}
                  onChange={(e) => setDiscipline(e.target.value)}
                  className="w-full min-h-[44px] border border-white/20 bg-[#231F20] px-3.5 py-2.5 text-sm text-white focus:border-[#6DBE45] focus:outline-none"
                >
                  {SERVICE_DISCIPLINES.map((s) => (
                    <option key={s.id} value={s.name}>
                      {s.name}
                    </option>
                  ))}
                </select>
                {errors.discipline && (
                  <p role="alert" className="mt-1.5 text-xs text-rose-400">
                    {errors.discipline}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="contact-brief"
                  className="block text-xs font-medium text-[#BBDDAA] mb-1.5"
                >
                  Project Brief
                </label>
                <textarea
                  id="contact-brief"
                  name="brief"
                  rows={3}
                  value={brief}
                  onChange={(e) => setBrief(e.target.value)}
                  placeholder="Share scope, launch window, and visual ambitions..."
                  aria-invalid={Boolean(errors.brief)}
                  className="w-full border border-white/20 bg-[#231F20] px-3.5 py-2.5 text-sm text-white placeholder:text-white/35 focus:border-[#6DBE45] focus:outline-none"
                />
                {errors.brief && (
                  <p role="alert" className="mt-1.5 text-xs text-rose-400">
                    {errors.brief}
                  </p>
                )}
              </div>

              <button
                type="submit"
                className="inline-flex min-h-[44px] items-center gap-2.5 bg-[#6DBE45] px-6 py-3 text-xs font-bold tracking-wide text-[#142B17] hover:bg-[#BBDDAA] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                <span>Submit Commission Brief</span>
                <Send className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </form>
          )}
        </div>

        {/* Right half open for the converged signature VOID_X 3D composition */}
        <div className="lg:col-span-6 min-h-[200px] lg:min-h-[420px] pointer-events-none" />
      </div>

      <footer className="mx-auto mt-16 w-full max-w-[1360px] border-t border-white/10 pt-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between text-xs text-white/55">
        <div className="flex flex-wrap items-center gap-3">
          <span className="font-display font-bold text-white">VOID_X</span>
          <span aria-hidden="true">·</span>
          <span>Create Beyond Limits</span>
          <span aria-hidden="true">·</span>
          <span className="font-mono-tabular">2026</span>
        </div>
        <div className="flex flex-wrap items-center gap-6">
          <a href="#hero" className="hover:text-[#BBDDAA] transition-colors">
            Back to Top
          </a>
          <a href="#portfolio" className="hover:text-[#BBDDAA] transition-colors">
            Archive
          </a>
          <a href="#gallery" className="hover:text-[#BBDDAA] transition-colors">
            Exhibition
          </a>
        </div>
      </footer>
    </section>
  );
}
