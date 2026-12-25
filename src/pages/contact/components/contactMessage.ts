export interface ContactFields {
  name: string;
  email: string;
  project: string;
  source: string;
}

export type ContactErrors = Partial<Record<keyof ContactFields, string>>;

export const emptyContactFields: ContactFields = {
  name: "",
  email: "",
  project: "",
  source: "",
};

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function validateContact(fields: ContactFields): ContactErrors {
  const errors: ContactErrors = {};
  const email = fields.email.trim();

  if (!fields.name.trim()) errors.name = "Indiquez votre nom.";
  if (email && !EMAIL_RE.test(email)) {
    errors.email = "Cette adresse e-mail semble incomplète.";
  }
  if (!fields.project.trim()) {
    errors.project = "Décrivez votre projet en quelques mots.";
  }

  return errors;
}

export function buildContactMessage(fields: ContactFields) {
  const email = fields.email.trim();
  const source = fields.source.trim();

  return [
    `Bonjour, je suis ${fields.name.trim()}.`,
    fields.project.trim(),
    email && `Mon e-mail : ${email}`,
    source && `J'ai connu Twocoderz par : ${source}`,
  ]
    .filter(Boolean)
    .join("\n\n");
}
