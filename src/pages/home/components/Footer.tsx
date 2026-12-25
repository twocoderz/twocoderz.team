import { ROUTES } from "../../../routes";
import { Button } from "../../../shared/components/ui/Button";
import Container from "../../../shared/components/ui/Container";
import Section from "../../../shared/components/ui/Section";
import {
  CONTACT_EMAIL,
  CONTACT_PHONE_HREF,
  CONTACT_PHONE_LABEL,
  getWhatsAppHref,
} from "../../../shared/data/contact";

export default function Footer() {
  return (
    <Section id="site-footer" noScrollMargin>
      <Container>
        <div className="flex flex-col gap-p12">
          {/* WhatsApp */}
          <div
            className="flex flex-col md:flex-row items-start md:items-center justify-between gap-p8 rounded-r2 bg-black-5 p-p8"
          >
            <div className="flex flex-col">
              <h4 className="text-2xl font-semibold text-black-80 mb-p4">
                Parlons de votre projet
              </h4>
              <p className="text-lg lg:text-xl max-w-lg text-black-60 font-normal">
                Une question, une idée de site ou d&apos;application ?
                Écrivez-nous directement sur WhatsApp.
              </p>
            </div>
            <a
              href={getWhatsAppHref(
                "Bonjour, je vous écris depuis le site de Twocoderz.",
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="shrink-0"
            >
              <Button variant="secondary" size="sm">
                WhatsApp
              </Button>
            </a>
          </div>

          {/* Colonnes de liens */}
          <div className="grid grid-cols-2 px-8 lg:px-0 md:flex md:items-start md:justify-between gap-p8 md:gap-0">
            <div className="flex flex-col gap-p6">
              <p className="text-lg lg:text-sm text-black-60 font-semibold">
                Réseaux
              </p>
              <ul className="flex flex-col gap-p3">
                <li>
                  <a
                    href="#"
                    className="text-lg lg:text-sm text-black-80 hover:text-black transition-all duration-500"
                  >
                    Linked in
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="text-lg lg:text-sm text-black-80 hover:text-black transition-all duration-500"
                  >
                    Instagram
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="text-lg lg:text-sm text-black-80 hover:text-black transition-all duration-500"
                  >
                    Twitter
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="text-lg lg:text-sm text-black-80 hover:text-black transition-all duration-500"
                  >
                    Facebook
                  </a>
                </li>
              </ul>
            </div>

            <div
              id="about"
              className="flex scroll-mt-24 flex-col gap-p6 md:scroll-mt-28"
            >
              <p className="text-lg lg:text-sm text-black-60 font-semibold">
                Entreprise
              </p>
              <ul className="flex flex-col gap-p3">
                <li>
                  <a
                    href={ROUTES.ABOUT}
                    className="text-lg lg:text-sm text-black-80 hover:text-black transition-all duration-500"
                  >
                    À propos
                  </a>
                </li>
                <li>
                  <a
                    href={ROUTES.SERVICES}
                    className="text-lg lg:text-sm text-black-80 hover:text-black transition-all duration-500"
                  >
                    Services
                  </a>
                </li>
                <li>
                  <a
                    href={ROUTES.WORK}
                    className="text-lg lg:text-sm text-black-80 hover:text-black transition-all duration-500"
                  >
                    Projets
                  </a>
                </li>
                <li>
                  <a
                    href={ROUTES.PROCESS}
                    className="text-lg lg:text-sm text-black-80 hover:text-black transition-all duration-500"
                  >
                    Processus
                  </a>
                </li>
              </ul>
            </div>

            <div
              id="blog"
              className="flex scroll-mt-24 flex-col gap-p6 md:scroll-mt-28"
            >
              <p className="text-lg lg:text-sm text-black-60 font-semibold">
                Ressources
              </p>
              <ul className="flex flex-col gap-p3">
                <li>
                  <a
                    href={ROUTES.FAQS}
                    className="text-lg lg:text-sm text-black-80 hover:text-black transition-all duration-500"
                  >
                    FAQs
                  </a>
                </li>
                <li>
                  <a
                    href="https://pixelpulse-blog.vercel.app/"
                    target="_blank"
                    className="text-lg lg:text-sm text-black-80 hover:text-black transition-all duration-500"
                  >
                    Blog
                  </a>
                </li>
              </ul>
            </div>

            <div
              id="contact"
              className="flex scroll-mt-24 flex-col gap-p6 md:scroll-mt-28"
            >
              <p className="text-lg lg:text-sm text-black-60 font-semibold">
                Contact
              </p>
              <ul className="flex flex-col gap-p3">
                <li>
                  <a
                    href={CONTACT_PHONE_HREF}
                    className="text-lg lg:text-sm text-black-80 hover:text-black transition-all duration-500"
                  >
                    {CONTACT_PHONE_LABEL}
                  </a>
                </li>
                <li>
                  <a
                    href={ROUTES.CONTACT}
                    className="text-lg lg:text-sm text-black-80 hover:text-black transition-all duration-500"
                  >
                    Nous contacter
                  </a>
                </li>
              </ul>
            </div>
          </div>

          {/* Bas de page */}
          <div className="border-t border-black-10">
            <div className="flex flex-col md:flex-row items-center justify-center py-p8 gap-p4 md:gap-0">
              <ul className="flex flex-wrap items-center justify-center gap-x-p6 gap-y-p2">
                <li>
                  <a
                    href="#"
                    className="text-xs text-black-60 hover:text-black transition-all duration-500"
                  >
                    &copy;2026 Twocoderz. Tous droits réservés
                  </a>
                </li>
                <li>
                  <a
                    href={`mailto:${CONTACT_EMAIL}`}
                    className="text-xs text-black-60 hover:text-black transition-all duration-500 sm:border-l sm:pl-p6 border-black-10"
                  >
                    {CONTACT_EMAIL}
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="text-xs text-black-60 hover:text-black transition-all duration-500 sm:border-l sm:pl-p6 border-black-10"
                  >
                    Plan du site
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="text-xs text-black-60 hover:text-black transition-all duration-500 sm:border-l sm:pl-p6 border-black-10"
                  >
                    Politique de confidentialité
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="text-xs text-black-60 hover:text-black transition-all duration-500 sm:border-l sm:pl-p6 border-black-10"
                  >
                    Conditions d’utilisation
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="text-xs text-black-60 hover:text-black transition-all duration-500 sm:border-l sm:pl-p6 border-black-10"
                  >
                    Politique des cookies
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </Container>
    </Section>
  );
}
