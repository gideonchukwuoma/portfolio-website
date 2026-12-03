import type { Testimonial } from "./types";

// Quotes are verbatim from the brief, in its order. Don't edit wording without the person's approval.
export const testimonials: Testimonial[] = [
  {
    name: "David Anigbo",
    title: "TODO: David Anigbo's job title",
    company: "BOMACH Group",
    companyUrl: "https://bomachgroup.com/",
    quote: "Very committed, disciplined and experienced developer. You can trust him to keep to his work and deliver on time.",
    featured: true,
  },
  {
    name: "Emmanuel Umeh",
    title: "TODO: Emmanuel Umeh's job title",
    company: "Webxiel",
    companyUrl: "https://webxiel.io/",
    quote: "Very experienced, easy to work with and committed fellow.",
    featured: true,
  },
  {
    name: "Onyekachi Ezekwe",
    title: "CEO & Co-founder",
    company: "Altior Essentials",
    quote: "The mobile application he built was just what we needed with a very beautiful UI/UX.",
    featured: true,
  },
  {
    name: "Gospel Obi Okwuchukwu",
    title: "TODO: Gospel Obi Okwuchukwu's job title",
    company: "Teranium",
    companyUrl: "https://teranium.co/",
    quote: "Working with him was a one of a kind experience.",
    featured: true,
    todo: "TODO: Gospel to approve the wording (\"a one-of-a-kind experience\") or send a more specific line. Quote kept exactly as given until then.",
  },
  {
    name: "Divine Chukwunyem",
    title: "Visual Designer",
    quote:
      "He is really good when it comes to software development, he delivers on time and if it's something beyond his reach he will try to make you understand the situation.",
    featured: false,
    todo: "TODO: company or project Divine and Gideon worked on together (brief requires company or project on every testimonial).",
  },
  {
    name: "Chidubem Adimonye",
    title: "Graphic Designer & Frontend Developer",
    quote: "He delivers on time, he has integrity and his work is unique.",
    featured: false,
    todo: "TODO: company or project Chidubem and Gideon worked on together (brief requires company or project on every testimonial).",
  },
];
