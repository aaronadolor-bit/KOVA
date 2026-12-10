import {FormEvent, useState} from 'react';
import {CheckCircle2} from 'lucide-react';

interface AboutAndContactSectionProps {
  onNavigate: (sectionId: string) => void;
}

type InquiryType = 'Private Viewing' | 'Architectural Dossier' | 'Commission Brief';

const INQUIRY_TYPES: InquiryType[] = [
  'Private Viewing',
  'Architectural Dossier',
  'Commission Brief',
];

export function AboutAndContactSection({onNavigate}: AboutAndContactSectionProps) {
  const [inquiryType, setInquiryType] = useState<InquiryType>('Private Viewing');
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [preferredDate, setPreferredDate] = useState('');
  const [notes, setNotes] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmedName = fullName.trim();
    const trimmedEmail = email.trim();
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!trimmedName) {
      setError('Please enter your full name.');
      return;
    }
    if (!emailPattern.test(trimmedEmail)) {
      setError('Please enter a valid email address.');
      return;
    }

    setError(null);
    setSubmitted(true);
  };

  const handleReset = () => {
    setFullName('');
    setEmail('');
    setPreferredDate('');
    setNotes('');
    setError(null);
    setSubmitted(false);
  };

  return (
    <>
      {/* ABOUT PRACTICE SECTION */}
      <section
        id="about"
        aria-labelledby="about-heading"
        className="w-full py-12 sm:py-16 lg:py-20 border-t border-white/[0.06]"
      >
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            <div className="lg:col-span-5 space-y-3">
              <p className="text-xs font-medium tracking-[0.08em] text-[#C9A96E]">
                About KOVA · Practice & Ethos
              </p>
              <h2
                id="about-heading"
                className="font-serif text-3xl sm:text-4xl font-normal leading-[1.15] text-[#F4F1EA] [text-wrap:balance]"
              >
                Site-responsive residences shaped by stone, timber, and quiet permanence.
              </h2>
            </div>

            <div className="lg:col-span-7 space-y-8">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 text-[15px] leading-relaxed text-[#A5A198]">
                <p>
                  Founded in 2016 between Carmel-by-the-Sea and Zurich, KOVA partners
                  with structural engineers, stone quarries, and master millworkers to
                  deliver private coastal and alpine residences as complete architectural
                  editions.
                </p>
                <p>
                  Every commission begins with a twelve-month solar and wind study of
                  the headland before a single slab is poured—ensuring each living
                  volume frames natural light without visual clutter.
                </p>
              </div>

              <div className="grid grid-cols-3 gap-4 pt-6 border-t border-white/[0.08]">
                <div>
                  <div className="font-serif text-2xl sm:text-3xl text-[#F4F1EA] tabular-nums">
                    18
                  </div>
                  <div className="mt-1 text-xs text-[#9E9A90]">
                    Completed Commissions
                  </div>
                </div>
                <div>
                  <div className="font-serif text-2xl sm:text-3xl text-[#F4F1EA] tabular-nums">
                    2016
                  </div>
                  <div className="mt-1 text-xs text-[#9E9A90]">
                    Studio Established
                  </div>
                </div>
                <div>
                  <div className="font-serif text-2xl sm:text-3xl text-[#F4F1EA]">
                    CA · CH
                  </div>
                  <div className="mt-1 text-xs text-[#9E9A90]">
                    Carmel & Zurich Studios
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CONTACT & PRIVATE VIEWING SECTION */}
      <section
        id="contact"
        aria-labelledby="contact-heading"
        className="w-full py-12 sm:py-16 lg:py-20 border-t border-white/[0.06]"
      >
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            <div className="lg:col-span-5 space-y-5">
              <p className="text-xs font-medium tracking-[0.08em] text-[#C9A96E]">
                Private Acquisition & Representation
              </p>
              <h2
                id="contact-heading"
                className="font-serif text-3xl sm:text-4xl font-normal leading-[1.15] text-[#F4F1EA] [text-wrap:balance]"
              >
                Arrange a private twilight viewing of Caldera Pavilion.
              </h2>
              <p className="text-[15px] leading-relaxed text-[#A5A198]">
                Appointments are hosted individually with the lead architectural
                partner. Full structural drawings, provenance records, and private
                dossier packages are available upon verification.
              </p>

              <div className="pt-4 border-t border-white/[0.08] space-y-2 text-xs text-[#9E9A90]">
                <div className="flex items-center justify-between gap-4">
                  <span>Location</span>
                  <span className="text-[#F4F1EA]">Coastlands Ridge, Big Sur, CA</span>
                </div>
                <div className="flex items-center justify-between gap-4">
                  <span>Direct Desk</span>
                  <span className="font-mono text-[#F4F1EA]">atelier@kova-residences.com</span>
                </div>
                <div className="flex items-center justify-between gap-4">
                  <span>Advisory Line</span>
                  <span className="font-mono tabular-nums text-[#F4F1EA]">+1 (831) 555-0194</span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7 rounded-2xl bg-[#101013] border border-white/[0.08] p-6 sm:p-8">
              {submitted ? (
                <div className="py-8 space-y-4">
                  <div className="inline-flex items-center gap-2.5 text-[#C9A96E]">
                    <CheckCircle2 className="w-5 h-5" />
                    <span className="text-xs font-medium tracking-[0.06em]">
                      Inquiry Confirmed
                    </span>
                  </div>
                  <h3 className="font-serif text-2xl sm:text-3xl text-[#F4F1EA]">
                    Thank you, {fullName}.
                  </h3>
                  <p className="text-sm leading-relaxed text-[#A5A198] max-w-lg">
                    Your {inquiryType.toLowerCase()} request for Caldera Pavilion has
                    been registered under <span className="text-[#F4F1EA]">{email}</span>.
                    Our senior architectural advisor will respond within one business day.
                  </p>
                  <button
                    type="button"
                    onClick={handleReset}
                    className="mt-2 inline-flex items-center px-4 py-2 rounded-lg bg-[#16161B] hover:bg-white/10 border border-white/15 text-xs font-medium text-[#F4F1EA] transition-colors cursor-pointer"
                  >
                    Submit Another Inquiry
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div>
                    <span className="block text-xs text-[#9E9A90] mb-2">
                      Inquiry Focus
                    </span>
                    <div
                      role="group"
                      aria-label="Select inquiry focus"
                      className="grid grid-cols-1 sm:grid-cols-3 gap-2"
                    >
                      {INQUIRY_TYPES.map((type) => {
                        const isSelected = inquiryType === type;
                        return (
                          <button
                            key={type}
                            type="button"
                            onClick={() => setInquiryType(type)}
                            aria-pressed={isSelected}
                            className={`px-3 py-2.5 rounded-lg text-xs font-medium border transition-colors cursor-pointer whitespace-nowrap ${
                              isSelected
                                ? 'bg-[#F4F1EA] text-[#08080A] border-[#F4F1EA]'
                                : 'bg-[#16161B] text-[#9E9A90] border-white/10 hover:text-[#F4F1EA] hover:border-white/25'
                            }`}
                          >
                            {type}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="inquiry-name"
                        className="block text-xs text-[#9E9A90] mb-1.5"
                      >
                        Full Name
                      </label>
                      <input
                        id="inquiry-name"
                        type="text"
                        required
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        placeholder="Clara Lindqvist"
                        className="w-full px-3.5 py-2.5 rounded-lg bg-[#16161B] border border-white/10 text-sm text-[#F4F1EA] placeholder:text-[#66635C] focus:outline-none focus:border-[#C9A96E]"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="inquiry-email"
                        className="block text-xs text-[#9E9A90] mb-1.5"
                      >
                        Email Address
                      </label>
                      <input
                        id="inquiry-email"
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="clara@domain.com"
                        className="w-full px-3.5 py-2.5 rounded-lg bg-[#16161B] border border-white/10 text-sm text-[#F4F1EA] placeholder:text-[#66635C] focus:outline-none focus:border-[#C9A96E]"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="inquiry-date"
                      className="block text-xs text-[#9E9A90] mb-1.5"
                    >
                      Preferred Viewing Window (Optional)
                    </label>
                    <input
                      id="inquiry-date"
                      type="text"
                      value={preferredDate}
                      onChange={(e) => setPreferredDate(e.target.value)}
                      placeholder="e.g. Late afternoon, Friday or Saturday"
                      className="w-full px-3.5 py-2.5 rounded-lg bg-[#16161B] border border-white/10 text-sm text-[#F4F1EA] placeholder:text-[#66635C] focus:outline-none focus:border-[#C9A96E]"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="inquiry-notes"
                      className="block text-xs text-[#9E9A90] mb-1.5"
                    >
                      Notes
                    </label>
                    <textarea
                      id="inquiry-notes"
                      rows={3}
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder="Share viewing preferences or specific architectural documentation requested."
                      className="w-full px-3.5 py-2.5 rounded-lg bg-[#16161B] border border-white/10 text-sm text-[#F4F1EA] placeholder:text-[#66635C] focus:outline-none focus:border-[#C9A96E] resize-none"
                    />
                  </div>

                  {error && (
                    <p role="alert" className="text-xs text-[#E57373]">
                      {error}
                    </p>
                  )}

                  <div className="flex items-center justify-between gap-4 pt-1">
                    <span className="text-xs text-[#9E9A90]">
                      Confidential architectural consultation
                    </span>
                    <button
                      type="submit"
                      className="px-5 py-2.5 rounded-lg bg-[#F4F1EA] hover:bg-[#C9A96E] text-[#08080A] text-xs font-medium tracking-[0.04em] transition-colors duration-200 cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A96E]"
                    >
                      Request Appointment
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* QUIET ARCHITECTURAL FOOTER */}
      <footer className="w-full border-t border-white/[0.06] py-8">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#9E9A90]">
          <div className="flex items-center gap-3">
            <span className="font-serif text-base tracking-[0.16em] text-[#F4F1EA]">
              KOVA
            </span>
            <span aria-hidden="true" className="text-white/20">
              ·
            </span>
            <span>Caldera Pavilion, Big Sur</span>
          </div>

          <div className="flex items-center gap-6">
            {['home', 'architecture', 'gallery', 'about', 'contact'].map((id) => (
              <button
                key={id}
                type="button"
                onClick={() => onNavigate(id)}
                className="capitalize hover:text-[#F4F1EA] transition-colors cursor-pointer"
              >
                {id}
              </button>
            ))}
          </div>

          <p className="font-mono text-[11px] text-[#66635C]">
            © 2026 KOVA Architectural Studio
          </p>
        </div>
      </footer>
    </>
  );
}
