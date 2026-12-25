import { useState, type FormEvent } from "react";
import { Button } from "../../../shared/components/ui/Button";
import Input from "../../../shared/components/ui/MyInput";
import Textarea from "../../../shared/components/ui/MyTextarea";
import { getEmailHref, getWhatsAppHref } from "../../../shared/data/contact";
import {
  buildContactMessage,
  emptyContactFields,
  validateContact,
  type ContactErrors,
  type ContactFields,
} from "./contactMessage";

function openInNewTab(url: string) {
  const tab = window.open(url, "_blank");
  if (tab) {
    tab.opener = null;
  } else {
    // Onglet bloqué par le navigateur : on ouvre dans la page actuelle.
    window.location.href = url;
  }
}

export default function ContactForm() {
  const [fields, setFields] = useState<ContactFields>(emptyContactFields);
  const [errors, setErrors] = useState<ContactErrors>({});

  const updateField = (name: keyof ContactFields, value: string) => {
    setFields((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: undefined }));
  };

  /** Renvoie le message à envoyer, ou null s'il manque quelque chose. */
  const prepareMessage = () => {
    const nextErrors = validateContact(fields);
    setErrors(nextErrors);
    return Object.keys(nextErrors).length > 0
      ? null
      : buildContactMessage(fields);
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const message = prepareMessage();
    if (message) openInNewTab(getWhatsAppHref(message));
  };

  const handleEmail = () => {
    const message = prepareMessage();
    if (message) {
      window.location.href = getEmailHref("Projet avec Twocoderz", message);
    }
  };

  return (
    <form onSubmit={handleSubmit} noValidate className="w-full">
      <div className="flex flex-col gap-p8">
        <Input
          type="text"
          name="name"
          aria-label="Nom complet"
          required
          autoComplete="name"
          placeholder="Nom complet"
          value={fields.name}
          onChange={(event) => updateField("name", event.target.value)}
          error={errors.name}
          className="placeholder:text-black-40 placeholder:text-lg w-full"
        />
        <Input
          type="email"
          name="email"
          aria-label="E-mail, facultatif"
          autoComplete="email"
          placeholder="E-mail (facultatif)"
          value={fields.email}
          onChange={(event) => updateField("email", event.target.value)}
          error={errors.email}
          className="placeholder:text-black-40 placeholder:text-lg w-full"
        />
        <Textarea
          name="project"
          aria-label="Votre projet"
          placeholder="Décrivez votre projet"
          required
          value={fields.project}
          onChange={(event) => updateField("project", event.target.value)}
          error={errors.project}
          className="h-48 placeholder:text-black-40 placeholder:text-lg w-full"
        />
        <Input
          type="text"
          name="source"
          aria-label="Comment avez-vous connu Twocoderz ?"
          autoComplete="off"
          placeholder="Comment avez-vous connu Twocoderz ?"
          value={fields.source}
          onChange={(event) => updateField("source", event.target.value)}
          className="placeholder:text-black-40 placeholder:text-sm md:placeholder:text-lg w-full"
        />
      </div>
      <p className="text-black-80 text-sm font-normal mx-auto max-w-xl text-center mt-p8">
        Votre message s&apos;ouvre dans WhatsApp ou dans votre messagerie, et
        vous l&apos;envoyez vous-même. Ce formulaire n&apos;enregistre rien sur
        ce site.
      </p>
      <div className="flex flex-col items-center gap-p4 mt-p8">
        <Button type="submit" variant="primary" size="sp" className="px-8 md:px-16">
          <span>Envoyer sur WhatsApp</span>
        </Button>
        <button
          type="button"
          onClick={handleEmail}
          className="cursor-pointer text-lg font-normal text-black-60 hover:text-black-90 hover:underline"
        >
          Envoyer par e-mail
        </button>
      </div>
    </form>
  );
}
