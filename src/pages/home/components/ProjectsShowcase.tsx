import Container from "../../../shared/components/ui/Container";
import MyLink from "../../../shared/components/ui/MyLink";
import { projectLogosData } from "../../../shared/data/projectLogos";
import Projects from "./Projects";
import Section from "../../../shared/components/ui/Section";
import { ROUTES } from "../../../routes";

export default function ProjectsShowcase() {
  return (
    <Section id="works">
      <Container>
        <div className="flex flex-col gap-p6 mb-p12 lg:mb-p8">
          <h2 className="text-4xl lg:text-4xl font-bold text-black tracking-tight">
            Nos projets
          </h2>
          <div className="flex flex-col md:flex-row items-start justify-between gap-p8">
            <MyLink label="Tous les projets" href={ROUTES.WORK} />
            <p className="text-black-80 text-xl lg:text-xl max-w-md">
              Des sites et des applications que nous avons conçus et développés
              nous-mêmes, de la première maquette au produit final.
            </p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-p2 md:gap-p4 lg:gap-p8 mt-p16">
            {projectLogosData.map((logo) => (
              <a
                key={logo.name}
                href={logo.href}
                className="group flex items-center justify-center gap-p2 py-p4 lg:py-p8"
              >
                <img
                  src={logo.src}
                  alt={logo.isWordmark ? logo.name : ""}
                  className="h-7 lg:h-10 rounded-r1 group-hover:scale-105 transition-all duration-500 w-auto"
                />
                {!logo.isWordmark && (
                  <span className="text-base lg:text-xl font-medium text-black-80">
                    {logo.name}
                  </span>
                )}
              </a>
            ))}
          </div>
        </div>
        <Projects />
      </Container>
    </Section>
  );
}
