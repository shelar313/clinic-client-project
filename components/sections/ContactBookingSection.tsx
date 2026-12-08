"use client";

import { useState } from "react";
import Image from "next/image";
import {
  Clock,
  Mail,
  MapPin,
  MessageCircle,
  Navigation,
  Phone,
  CheckCircle2,
} from "lucide-react";
import { InstagramIcon } from "@/components/BrandIcons";
import { clinicInfo } from "@/content/clinic";
import { clinicImages } from "@/content/images";
import { treatmentCategories } from "@/content/treatments";
import { buildBookingWhatsAppUrl } from "@/lib/whatsapp";
import { Reveal, SectionEyebrow } from "../EditorialPrimitives";

interface FormErrors {
  name?: string;
  phone?: string;
  treatment?: string;
}

export function ContactBookingSection() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [treatment, setTreatment] = useState("");
  const [preferredDate, setPreferredDate] = useState("");
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState<FormErrors>({});
  const [preparedUrl, setPreparedUrl] = useState<string | null>(null);

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (name.trim().length < 2) {
      next.name = "Please enter your full name.";
    }
    const digits = phone.replace(/\D/g, "");
    if (digits.length < 10 || digits.length > 13) {
      next.phone = "Please enter a valid 10-digit mobile number.";
    }
    if (!treatment.trim()) {
      next.treatment = "Please choose a treatment or consultation type.";
    }
    return next;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validation = validate();
    setErrors(validation);

    if (Object.keys(validation).length > 0) {
      setPreparedUrl(null);
      return;
    }

    const url = buildBookingWhatsAppUrl({
      name,
      phone,
      treatment,
      preferredDate,
      message,
    });
    setPreparedUrl(url);
    window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    <section
      id="contact-booking"
      className="bg-[#F4E1DF]/55 py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionEyebrow label="Appointments & Directions" />
          <h2 className="mt-4 font-serif text-3xl leading-[1.12] font-semibold text-[#2B2A28] sm:text-4xl lg:text-[2.85rem]">
            Visit us in <em className="italic text-[#A85558]">Ravet</em>
          </h2>
          <p className="mt-3 max-w-xl text-sm leading-relaxed text-[#5E5A59] sm:text-base">
            Opposite Irani Cafe, above Samsung Gallery on SB Patil School Road,
            Ravet.
          </p>
        </Reveal>

        <div className="mt-10 grid gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Left: Contact details + Google Map */}
          <Reveal className="lg:col-span-6 space-y-6">
            <div className="rounded-[26px] border border-[#D59F9D]/45 bg-white p-6 sm:p-7 shadow-[0_10px_30px_rgba(43,42,40,0.04)]">
              <address className="not-italic space-y-4 text-sm text-[#2B2A28]">
                <div className="flex items-start gap-3.5">
                  <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#F4E1DF] text-[#A85558]">
                    <MapPin className="h-4 w-4" strokeWidth={1.75} />
                  </span>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#5E5A59]">
                      Clinic Address
                    </p>
                    <p className="mt-1 leading-relaxed">{clinicInfo.address.full}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#F4E1DF] text-[#A85558]">
                    <Phone className="h-4 w-4" strokeWidth={1.75} />
                  </span>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#5E5A59]">
                      Phone & WhatsApp
                    </p>
                    <a
                      href={clinicInfo.phoneHref}
                      className="mt-1 inline-block font-semibold text-[#2B2A28] underline decoration-[#D59F9D] underline-offset-4 hover:text-[#A85558]"
                    >
                      {clinicInfo.phone}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#F4E1DF] text-[#A85558]">
                    <Mail className="h-4 w-4" strokeWidth={1.75} />
                  </span>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#5E5A59]">
                      Email
                    </p>
                    <a
                      href={clinicInfo.emailHref}
                      className="mt-1 inline-block break-all font-medium text-[#2B2A28] hover:text-[#A85558]"
                    >
                      {clinicInfo.email}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#F4E1DF] text-[#A85558]">
                    <Clock className="h-4 w-4" strokeWidth={1.75} />
                  </span>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#5E5A59]">
                      Clinic Hours
                    </p>
                    <p className="mt-1 font-medium text-[#2B2A28]">
                      {clinicInfo.hours}
                    </p>
                    <p className="text-xs text-[#5E5A59]">{clinicInfo.hoursNote}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#F4E1DF] text-[#A85558]">
                    <InstagramIcon className="h-4 w-4" strokeWidth={1.75} />
                  </span>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#5E5A59]">
                      Instagram
                    </p>
                    <a
                      href={clinicInfo.instagramUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-1 inline-block font-medium text-[#A85558] hover:underline"
                    >
                      {clinicInfo.instagramHandle}
                    </a>
                  </div>
                </div>
              </address>
            </div>

            {/* Official Clinic Card */}
            <div className="overflow-hidden rounded-[24px] border border-[#D59F9D]/45 bg-white p-2.5 shadow-[0_10px_30px_rgba(43,42,40,0.04)]">
              <div className="relative aspect-[1024/584] w-full overflow-hidden rounded-[18px] bg-[#FBF4F2]">
                <Image
                  src={clinicImages.clinicCard.src}
                  alt={clinicImages.clinicCard.alt}
                  fill
                  sizes="(max-width: 1024px) 94vw, 560px"
                  className="object-contain"
                  loading="lazy"
                />
              </div>
            </div>

            {/* Map embed + Directions */}
            <div className="overflow-hidden rounded-[26px] border border-[#D59F9D]/45 bg-white p-3 shadow-[0_10px_30px_rgba(43,42,40,0.04)]">
              <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[18px] bg-[#FBF4F2]">
                <iframe
                  title="Google Map location of Doctor Skinn Clinic, Ravet"
                  src={clinicInfo.mapsEmbedUrl}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="h-full w-full border-0"
                />
              </div>
              <div className="mt-3 flex items-center justify-between gap-3 px-2 pb-1">
                <span className="text-xs text-[#5E5A59]">
                  SB Patil School Rd, Ravet
                </span>
                <a
                  href={clinicInfo.directionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-11 items-center gap-2 rounded-full border border-[#2B2A28]/25 bg-[#FBF4F2] px-5 text-xs font-semibold uppercase tracking-[0.1em] text-[#2B2A28] transition-colors hover:border-[#A85558] hover:text-[#A85558]"
                >
                  <Navigation className="h-3.5 w-3.5 text-[#A85558]" strokeWidth={1.8} />
                  Get Directions
                </a>
              </div>
            </div>
          </Reveal>

          {/* Right: WhatsApp Booking Form */}
          <Reveal delay={0.08} className="lg:col-span-6">
            <div className="rounded-[28px] border border-[#D59F9D]/55 bg-white p-6 sm:p-8 shadow-[0_16px_44px_rgba(43,42,40,0.06)]">
              <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-[#2B2A28]">
                Request an Appointment
              </h3>
              <p className="mt-1.5 text-sm text-[#5E5A59]">
                Share your details to open a prefilled WhatsApp appointment
                request.
              </p>

              <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
                <div>
                  <label
                    htmlFor="booking-name"
                    className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#2B2A28]"
                  >
                    Full Name <span className="text-[#A85558]">*</span>
                  </label>
                  <input
                    id="booking-name"
                    name="name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Aditi Kulkarni"
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? "error-name" : undefined}
                    className="mt-1.5 h-12 w-full rounded-2xl border border-[#D59F9D]/60 bg-[#FBF4F2]/65 px-4 text-sm text-[#2B2A28] placeholder:text-[#898989] focus:border-[#A85558] focus:bg-white focus:outline-none"
                  />
                  {errors.name && (
                    <p id="error-name" className="mt-1 text-xs font-medium text-[#A85558]">
                      {errors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="booking-phone"
                    className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#2B2A28]"
                  >
                    Phone Number <span className="text-[#A85558]">*</span>
                  </label>
                  <input
                    id="booking-phone"
                    name="phone"
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="e.g. 98765 43210"
                    aria-invalid={Boolean(errors.phone)}
                    aria-describedby={errors.phone ? "error-phone" : undefined}
                    className="mt-1.5 h-12 w-full rounded-2xl border border-[#D59F9D]/60 bg-[#FBF4F2]/65 px-4 text-sm text-[#2B2A28] placeholder:text-[#898989] focus:border-[#A85558] focus:bg-white focus:outline-none"
                  />
                  {errors.phone && (
                    <p id="error-phone" className="mt-1 text-xs font-medium text-[#A85558]">
                      {errors.phone}
                    </p>
                  )}
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="booking-treatment"
                      className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#2B2A28]"
                    >
                      Treatment / Concern <span className="text-[#A85558]">*</span>
                    </label>
                    <select
                      id="booking-treatment"
                      name="treatment"
                      required
                      value={treatment}
                      onChange={(e) => setTreatment(e.target.value)}
                      aria-invalid={Boolean(errors.treatment)}
                      aria-describedby={
                        errors.treatment ? "error-treatment" : undefined
                      }
                      className="mt-1.5 h-12 w-full rounded-2xl border border-[#D59F9D]/60 bg-[#FBF4F2]/65 px-4 text-sm text-[#2B2A28] focus:border-[#A85558] focus:bg-white focus:outline-none"
                    >
                      <option value="">Select a concern or service</option>
                      <option value="General Consultation with Dr. Namrata">
                        General Consultation / Not Sure Yet
                      </option>
                      {treatmentCategories.map((cat) => (
                        <optgroup key={cat.id} label={cat.title}>
                          <option value={cat.title}>
                            {cat.title} (General Enquiry)
                          </option>
                          {cat.services.map((srv) => (
                            <option key={`${cat.id}-${srv}`} value={srv}>
                              {srv}
                            </option>
                          ))}
                        </optgroup>
                      ))}
                    </select>
                    {errors.treatment && (
                      <p
                        id="error-treatment"
                        className="mt-1 text-xs font-medium text-[#A85558]"
                      >
                        {errors.treatment}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="booking-date"
                      className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#2B2A28]"
                    >
                      Preferred Date <span className="text-[#5E5A59] font-normal">(Optional)</span>
                    </label>
                    <input
                      id="booking-date"
                      name="preferredDate"
                      type="date"
                      value={preferredDate}
                      onChange={(e) => setPreferredDate(e.target.value)}
                      className="mt-1.5 h-12 w-full rounded-2xl border border-[#D59F9D]/60 bg-[#FBF4F2]/65 px-4 text-sm text-[#2B2A28] focus:border-[#A85558] focus:bg-white focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="booking-message"
                    className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#2B2A28]"
                  >
                    Brief Note <span className="text-[#5E5A59] font-normal">(Optional)</span>
                  </label>
                  <textarea
                    id="booking-message"
                    name="message"
                    rows={3}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Preferred time (morning / evening) or brief concern..."
                    className="mt-1.5 w-full rounded-2xl border border-[#D59F9D]/60 bg-[#FBF4F2]/65 p-4 text-sm text-[#2B2A28] placeholder:text-[#898989] focus:border-[#A85558] focus:bg-white focus:outline-none"
                  />
                </div>

                <button
                  type="submit"
                  className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-full bg-[#A85558] px-6 text-sm font-semibold text-white shadow-[0_10px_26px_rgba(168,85,88,0.26)] transition-all hover:bg-[#8F4447] active:scale-[0.98]"
                >
                  <MessageCircle className="h-4 w-4" strokeWidth={2} />
                  Continue to WhatsApp
                </button>
              </form>

              {preparedUrl && (
                <div
                  role="status"
                  className="mt-5 rounded-2xl border border-[#25D366]/50 bg-[#25D366]/10 p-4 text-sm text-[#2B2A28]"
                >
                  <div className="flex items-start gap-2.5">
                    <CheckCircle2
                      className="mt-0.5 h-5 w-5 shrink-0 text-[#16793D]"
                      strokeWidth={1.8}
                    />
                    <div>
                      <p className="font-medium">
                        Your message is ready. Please tap Send in WhatsApp to
                        complete your request.
                      </p>
                      <a
                        href={preparedUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-2 inline-flex items-center gap-1.5 text-xs font-semibold text-[#A85558] underline underline-offset-4"
                      >
                        Open WhatsApp again if it didn&apos;t launch
                      </a>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
