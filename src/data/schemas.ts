import { z } from 'zod';

const linkSchema = z.object({
  label: z.string().min(1),
  href: z.string().min(1),
});

const menuLinkSchema = linkSchema.extend({
  children: z.array(linkSchema).optional(),
});

const ctaSchema = linkSchema.extend({
  hoverLabel: z.string().min(1).optional(),
});

export const siteSchema = z.object({
  name: z.string().min(1),
  description: z.string().min(1),
  locale: z.string().min(2),
});

export const companySchema = z.object({
  fullName: z.string().min(1),
  name: z.string().min(1),
  branding: z.object({
    icon: z.string().min(1),
    font: z.string().min(1),
    tagline: z.string().min(1),
    logoImage: z.string().min(1),
    favicon: z.string().min(1),
    logoSuffix: z.string().min(1),
  }),
  tagline: z.string().min(1),
  email: z.email(),
  phone: z.string().min(1),
  address: z.string().min(1),
  zipCode: z.string().min(1),
  city: z.string().min(1),
  hours: z.string().min(1),
  socials: z.record(z.string(), z.url()),
});

export const seoSchema = z.object({
  defaultTitle: z.string().min(1),
  defaultDescription: z.string().min(1),
  defaultOgImage: z.string().min(1),
  index: z.boolean(),
  follow: z.boolean(),
  analytics: z.object({
    googleAnalyticsId: z.string(),
    googleTagManagerId: z.string(),
    clarityId: z.string(),
  }),
});

export const headerSchema = z.object({
  items: z.array(menuLinkSchema),
  cta: ctaSchema,
  aria: z.object({
    menuOpen: z.string().min(1),
    menuClose: z.string().min(1),
    menuExpand: z.string().min(1),
    navMain: z.string().min(1),
    drawer: z.string().min(1),
    language: z.string().min(1),
  }),
});

export const footerSchema = z.object({
  about: z.string().min(1),
  contactTitle: z.string().min(1),
  copyrightText: z.string().min(1),
  attribution: z.object({
    label: z.string().min(1),
    href: z.url(),
    prefix: z.string().min(1),
    linkLabel: z.string().min(1),
  }),
  aria: z.object({
    quickNav: z.string().min(1),
    legalDocs: z.string().min(1),
  }),
  columns: z.array(
    z.object({
      title: z.string().min(1),
      links: z.array(linkSchema),
    }),
  ),
  legal: z.array(linkSchema),
  newsletter: z.object({
    title: z.string().min(1),
    description: z.string().min(1),
    placeholder: z.string().min(1),
    consent: z.string().min(1),
  }),
  promo: z.object({
    tagline: z.string().min(1),
    title: z.string().min(1),
    description: z.string().min(1),
    ctaLabel: z.string().min(1),
    ctaHref: z.string().min(1),
    imageSrc: z.string().min(1),
    imageAlt: z.string().min(1),
  }),
});

export const breadcrumbsSchema = z.object({
  homeLabel: z.string().min(1),
  ariaLabel: z.string().min(1),
});

export const paginationSchema = z.object({
  ariaLabel: z.string().min(1),
  prevLabel: z.string().min(1),
  nextLabel: z.string().min(1),
});

export const formMessagesSchema = z.object({
  submitLabel: z.string().min(1),
  submittingLabel: z.string().min(1),
  loadingTitle: z.string().min(1),
  loadingMessage: z.string().min(1),
  successTitle: z.string().min(1),
  errorTitle: z.string().min(1),
  resetLabel: z.string().min(1),
  retryLabel: z.string().min(1),
  successMessage: z.string().min(1),
  errorMessage: z.string().min(1),
  networkError: z.string().min(1),
  privacyNote: z.string().min(1),
  privacyLinkLabel: z.string().min(1),
  privacyHref: z.string().min(1),
  heading: z.string().min(1),
  intro: z.string().min(1).optional(),
  rodoConsent: z.string().min(1),
  /** Adres, na który formularz wysyła dane metodą POST. Pusty adres włącza tryb demo bez wysyłki. */
  endpoint: z.string().optional(),
  demoMessage: z.string().min(1).optional(),
  /** Field messages in the page language; they replace the browser's own validation text. */
  validation: z.object({
    required: z.string().min(1),
    email: z.string().min(1),
    invalid: z.string().min(1),
  }),
  serviceField: z
    .object({
      name: z.string().min(1),
      label: z.string().min(1),
      placeholder: z.string().min(1),
      otherOption: z.string().min(1),
    })
    .optional(),
  defaultFields: z.array(
    z.object({
      name: z.string().min(1),
      label: z.string().min(1),
      type: z.string().min(1),
      required: z.boolean(),
      placeholder: z.string().min(1),
      autoComplete: z.string().min(1).optional(),
      rows: z.number().int().positive().optional(),
    }),
  ),
});

export const cookieConsentSchema = z.object({
  title: z.string().min(1),
  description: z.string().min(1),
  acceptLabel: z.string().min(1),
  essentialLabel: z.string().min(1),
  settingsLabel: z.string().min(1),
  privacyHref: z.string().min(1),
});

export const legalSchema = z.object({
  updatedLabel: z.string().min(1),
  legalBackLabel: z.string().min(1),
  legalFaqTitle: z.string().min(1),
  legalFaqText: z.string().min(1),
  legalContactCta: z.string().min(1),
  legalContactHref: z.string().min(1),
});

export const lightboxSchema = z.object({
  closeLabel: z.string().min(1),
  alt: z.string().min(1),
  prevLabel: z.string().min(1),
  nextLabel: z.string().min(1),
  emptyLabel: z.string().min(1),
});

export const floatingBarSchema = z.object({
  ariaBackToTop: z.string().min(1),
  ariaCall: z.string().min(1),
  ariaEmail: z.string().min(1),
  backToTopLabel: z.string().min(1),
});

const imageSlotSchema = z.object({
  src: z.string().min(1).optional(),
  alt: z.string().min(1),
  placeholder: z.string().min(1),
});

export const heroSchema = z.object({
  title: z.string().min(1),
  description: z.string().min(1),
  primaryCta: ctaSchema,
  secondaryCta: ctaSchema,
  rating: z.object({ score: z.string().min(1), label: z.string().min(1) }),
  image: imageSlotSchema,
  imageNote: z.string().min(1),
});

export const servicesSchema = z.object({
  title: z.string().min(1),
  description: z.string().min(1),
  link: linkSchema,
  items: z.array(
    z.object({
      title: z.string().min(1),
      description: z.string().min(1),
      href: z.string().min(1),
      image: imageSlotSchema,
    }),
  ),
});

export const proofSchema = z.object({
  title: z.string().min(1),
  description: z.string().min(1),
  image: imageSlotSchema,
  stats: z.array(z.object({ value: z.string().min(1), label: z.string().min(1) })).min(2),
});

export const processSchema = z.object({
  title: z.string().min(1),
  description: z.string().min(1),
  steps: z.array(z.object({ title: z.string().min(1), description: z.string().min(1) })).min(2),
});

export const testimonialsSchema = z.object({
  title: z.string().min(1),
  rating: z.object({ score: z.string().min(1), label: z.string().min(1) }),
  items: z.array(
    z.object({
      quote: z.string().min(1),
      author: z.string().min(1),
      role: z.string().min(1),
    }),
  ),
});

export const ctaSectionSchema = z.object({
  title: z.string().min(1),
  description: z.string().min(1),
  cta: ctaSchema,
});

/** Dokument prawny: treść w jednym polu body (akapity, "## " dla sekcji, "- " dla list) z placeholderami danych firmy. */
export const legalPageSchema = z.object({
  seo: z.object({
    title: z.string().min(1),
    description: z.string().min(1),
  }),
  label: z.string().min(1),
  tagline: z.string().min(1),
  title: z.string().min(1),
  lead: z.string().min(1),
  lastUpdated: z.string().min(1),
  body: z.string().min(1),
});

export const pageSchema = z.object({
  seo: z.object({
    title: z.string().min(1),
    description: z.string().min(1),
  }),
  /** Krótka nazwa strony w okruszkach i w etykiecie nad tytułem. */
  label: z.string().min(1),
  tagline: z.string().min(1),
  title: z.string().min(1),
  lead: z.string().min(1),
  /** Ścieżka zdjęcia nagłówka jest opcjonalna, bo część stron ma tylko tekst zastępczy. */
  heroImage: z
    .object({ src: z.string().min(1).optional(), alt: z.string().min(1), note: z.string().min(1).optional() })
    .optional(),
  /** Teksty karty kontaktu, używane tylko na stronie kontaktu. */
  contactCard: z
    .object({
      title: z.string().min(1),
      phone: z.string().min(1),
      email: z.string().min(1),
      hours: z.string().min(1),
      address: z.string().min(1),
    })
    .optional(),
  sections: z.array(
    z.object({
      heading: z.string().min(1),
      body: z.string().min(1),
      /** Zdjęcie przy sekcji, używane na realizacjach. */
      image: z.object({ src: z.string().min(1), alt: z.string().min(1) }).optional(),
    }),
  ),
  cta: ctaSchema.optional(),
  /** Tabela „co obejmuje” i FAQ, tylko na podstronach usług. */
  service: z
    .object({
      /** Czas całej wizyty do nagłówka, gdy pozycje tabeli składają się na jedną usługę. */
      time: z.string().min(1).optional(),
      includesTitle: z.string().min(1),
      columns: z.object({ item: z.string().min(1), time: z.string().min(1), price: z.string().min(1) }),
      items: z
        .array(z.object({ name: z.string().min(1), time: z.string().min(1), priceFrom: z.string().min(1) }))
        .min(4)
        .max(6),
      faqTitle: z.string().min(1),
      faq: z.array(z.object({ question: z.string().min(1), answer: z.string().min(1) })).length(3),
      /** Galeria zdjęć usługi, 1 do 2 pozycji. */
      gallery: z.array(z.object({ src: z.string().min(1), alt: z.string().min(1) })).min(1).max(2).optional(),
    })
    .optional(),
});

/** Strona główna warsztatu: każda sekcja to osobny klucz, a pozycje usług i zlecenia mają wspólne id. */
export const homeSchema = z.object({
  statusBar: z.object({
    open: z.string().min(1),
    nextSlotLabel: z.string().min(1),
    nextSlot: z.string().min(1),
  }),
  hero: z.object({
    wordmark: z.string().min(1),
    title: z.string().min(1),
    lead: z.string().min(1),
    primaryCta: linkSchema,
    secondaryCta: linkSchema,
    image: z.object({ src: z.string().min(1), alt: z.string().min(1) }),
    chips: z.array(z.string().min(1)).min(1),
    rating: z.object({ score: z.string().min(1), count: z.string().min(1), label: z.string().min(1) }),
    orderNo: z.string().min(1),
  }),
  services: z.object({
    title: z.string().min(1),
    intro: z.string().min(1),
    note: z.string().min(1),
    columns: z.object({ service: z.string().min(1), time: z.string().min(1), price: z.string().min(1) }),
    items: z.array(
      z.object({
        id: z.string().min(1),
        name: z.string().min(1),
        description: z.string().min(1),
        duration: z.string().min(1),
        priceFrom: z.string().min(1),
        href: z.string().min(1),
      }),
    ),
  }),
  repairOrder: z.object({
    title: z.string().min(1),
    intro: z.string().min(1),
    listTitle: z.string().min(1),
    cardTitle: z.string().min(1),
    orderLabel: z.string().min(1),
    dateLabel: z.string().min(1),
    emptyText: z.string().min(1),
    totalLabel: z.string().min(1),
    disclaimer: z.string().min(1),
    cta: linkSchema,
    /** Kwota w złotych, orientacyjna. */
    items: z.array(
      z.object({
        id: z.string().min(1),
        name: z.string().min(1),
        price: z.number().int().positive(),
        duration: z.string().min(1),
      }),
    ),
  }),
  workshop: z.object({
    title: z.string().min(1),
    intro: z.string().min(1),
    bays: z.array(
      z.object({
        image: z.string().min(1),
        alt: z.string().min(1),
        name: z.string().min(1),
        caption: z.string().min(1),
      }),
    ),
  }),
  rules: z.object({
    title: z.string().min(1),
    items: z.array(z.object({ title: z.string().min(1), text: z.string().min(1) })).min(1),
  }),
  brands: z.object({
    title: z.string().min(1),
    intro: z.string().min(1),
    items: z.array(z.string().min(1)).min(1),
  }),
  faq: z
    .object({
      title: z.string().min(1),
      items: z.array(z.object({ question: z.string().min(1), answer: z.string().min(1) })).min(2),
    })
    .optional(),
  reviews: z.object({
    title: z.string().min(1),
    score: z.string().min(1),
    count: z.string().min(1),
    photo: z.object({ src: z.string().min(1), alt: z.string().min(1) }),
    items: z.array(
      z.object({
        name: z.string().min(1),
        avatar: z.string().url().or(z.string().regex(/^\/(?!\/)[^\s]+$/)),
        car: z.string().min(1),
        rating: z.number().int().min(1).max(5),
        date: z.string().min(1),
        text: z.string().min(1),
      }),
    ),
  }),
  contact: z.object({
    title: z.string().min(1),
    intro: z.string().min(1),
    hoursTitle: z.string().min(1),
    hours: z.array(z.object({ days: z.string().min(1), time: z.string().min(1) })).min(1),
    addressTitle: z.string().min(1),
    phoneLabel: z.string().min(1),
    mapLabel: z.string().min(1),
    formTitle: z.string().min(1),
  }),
});
