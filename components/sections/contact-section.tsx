"use client";

import { Mail, Send } from "lucide-react";
import { useTranslations } from "next-intl";
import type { ComponentType } from "react";
import { FaGithub, FaLinkedin, FaWhatsapp } from "react-icons/fa";

type ContactChannel = {
  id: "email" | "github" | "linkedin" | "whatsapp";
  href: string;
  icon: ComponentType<{ className?: string }>;
  preferred?: boolean;
};

const CONTACT_CHANNELS: ContactChannel[] = [
  {
    id: "email",
    href: "mailto:dev.abdelrhman.mohammad@gmail.com",
    icon: Mail,
  },
  {
    id: "github",
    href: "https://github.com/abdelrahmanmohamed-web",
    icon: FaGithub,
  },
  {
    id: "linkedin",
    href: "https://www.linkedin.com/in/abdelrhman-mohammad-683632337",
    icon: FaLinkedin,
  },
  {
    id: "whatsapp",
    href: "https://wa.me/201211157554",
    icon: FaWhatsapp,
    preferred: true,
  },
];

export function ContactSection() {
  const t = useTranslations("contact");

  return (
    <div className="flex h-full w-full max-w-md flex-col items-center justify-center overflow-hidden py-3 pb-12 md:max-w-5xl md:py-6 md:pb-16">
      <div className="grid w-full grid-cols-1 items-stretch gap-4 md:grid-cols-12 md:gap-6">
        {/* Left Card: Start a conversation & Contact Channels */}
        <article className="flex flex-col justify-between rounded-2xl border border-amber bg-surface-card p-5 text-start shadow-lg shadow-black/5 backdrop-blur-md md:col-span-5 md:p-7">
          <div>
            <h2 className="text-xl font-extrabold tracking-tight text-text-primary md:text-3xl">
              {t("cardTitle")}
            </h2>
            <p className="mt-1.5 text-xs leading-relaxed text-text-muted md:mt-2.5 md:text-base">
              {t("cardDescription")}
            </p>

            <div
              className="my-3.5 h-px w-full bg-border-subtle md:my-5"
              aria-hidden="true"
            />
          </div>

          <ul className="grid grid-cols-2 gap-2.5 md:flex md:flex-col md:gap-2.5">
            {CONTACT_CHANNELS.map(({ id, href, icon: Icon, preferred }) => (
              <li key={id} className="relative min-w-0">
                {preferred && (
                  <span className="pointer-events-none absolute -top-2 inset-e-2 z-10 rounded-full bg-accent px-1.5 py-px font-mono text-[8px] font-bold uppercase tracking-wider text-accent-text shadow-xs md:hidden">
                    {t("preferredBadge")}
                  </span>
                )}
                <a
                  href={href}
                  target={id === "email" ? undefined : "_blank"}
                  rel={id === "email" ? undefined : "noopener noreferrer"}
                  className={
                    preferred
                      ? "group flex items-center justify-between gap-2 overflow-hidden rounded-xl border border-amber bg-amber/15 px-3 py-2.5 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-accent hover:bg-amber/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent md:gap-3 md:px-3.5 md:py-3"
                      : "group flex items-center justify-between gap-2 overflow-hidden rounded-xl border border-border-subtle bg-bg-page/40 px-3 py-2.5 transition-all duration-200 hover:border-accent hover:bg-surface-card focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent md:gap-3 md:px-3.5 md:py-2.5"
                  }
                >
                  <div className="flex min-w-0 flex-1 items-center gap-2.5 md:gap-3">
                    <span
                      className={
                        preferred
                          ? "flex size-8 shrink-0 items-center justify-center rounded-lg bg-accent text-accent-text md:size-9"
                          : "flex size-8 shrink-0 items-center justify-center rounded-lg border border-border-subtle bg-surface-card text-text-primary transition-colors group-hover:border-accent group-hover:text-accent md:size-9"
                      }
                    >
                      <Icon className="size-4" aria-hidden="true" />
                    </span>

                    <div className="min-w-0 flex-1">
                      <p className="truncate text-[11px] font-semibold uppercase tracking-wider text-text-muted md:text-xs">
                        {t(`channels.${id}.label`)}
                      </p>
                      <p className="truncate font-mono text-[11px] font-medium text-text-primary md:text-sm">
                        {t(`channels.${id}.value`)}
                      </p>
                    </div>
                  </div>

                  {preferred && (
                    <span className="hidden shrink-0 rounded-full bg-accent px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider text-accent-text md:inline-flex">
                      {t("preferredBadge")}
                    </span>
                  )}
                </a>
              </li>
            ))}
          </ul>
        </article>

        {/* Right Card: Contact Form (UI only) */}
        <article className="flex flex-col rounded-2xl border border-amber bg-surface-card p-5 text-start shadow-lg shadow-black/5 backdrop-blur-md md:col-span-7 md:p-7">
          <form
            className="flex h-full flex-col justify-between gap-3.5 md:gap-5"
            onSubmit={(e) => e.preventDefault()}
          >
            <div className="flex flex-1 flex-col gap-3 md:gap-4">
              <div className="grid grid-cols-2 gap-3 md:gap-4">
                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="contact-name"
                    className="text-[11px] font-semibold uppercase tracking-wider text-text-muted md:text-xs"
                  >
                    {t("nameLabel")}
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    placeholder={t("namePlaceholder")}
                    className="w-full rounded-xl border border-border-subtle bg-input-bg px-3 py-2 text-xs text-input-text placeholder:text-text-muted/60 transition-colors focus:border-accent focus:outline-none md:px-3.5 md:py-2.5 md:text-sm"
                  />
                </div>

                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="contact-email"
                    className="text-[11px] font-semibold uppercase tracking-wider text-text-muted md:text-xs"
                  >
                    {t("emailLabel")}
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    placeholder={t("emailPlaceholder")}
                    className="w-full rounded-xl border border-border-subtle bg-input-bg px-3 py-2 text-xs text-input-text placeholder:text-text-muted/60 transition-colors focus:border-accent focus:outline-none md:px-3.5 md:py-2.5 md:text-sm"
                  />
                </div>
              </div>

              <div className="flex flex-1 flex-col gap-1.5">
                <label
                  htmlFor="contact-message"
                  className="text-[11px] font-semibold uppercase tracking-wider text-text-muted md:text-xs"
                >
                  {t("messageLabel")}
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={4}
                  placeholder={t("messagePlaceholder")}
                  className="min-h-24 w-full flex-1 resize-none rounded-xl border border-border-subtle bg-input-bg px-3 py-2.5 text-xs text-input-text placeholder:text-text-muted/60 transition-colors focus:border-accent focus:outline-none md:min-h-32 md:px-3.5 md:py-3 md:text-sm"
                />
              </div>
            </div>

            <button
              type="submit"
              data-citadel-trigger="true"
              className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-accent px-5 py-2.5 text-xs font-semibold text-accent-text transition-transform duration-200 hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent sm:w-auto sm:self-end md:px-6 md:py-3 md:text-sm"
            >
              <Send className="size-3.5 md:size-4" aria-hidden="true" />
              <span>{t("submit")}</span>
            </button>
          </form>
        </article>
      </div>
    </div>
  );
}
