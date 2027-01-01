import type { CertificateItem } from "@/constants/certificates";
import { HomeSectionCarousel } from "@/components/home/sections/shared/home-section-carousel";
import { CertificadoCard } from "./certificado-card";
import { ViewAllCard } from "../shared/view-all-card";

type CertificatesCarouselProps = {
  items: CertificateItem[];
};

export const CertificatesCarousel = ({ items }: CertificatesCarouselProps) => (
  <HomeSectionCarousel
    items={[
      ...items.slice(0, 5),
      ...(items.length >= 5 ? [{ id: "view-all" as const }] : []),
    ]}
    ariaLabel="Certificates carousel"
    getSlideAriaLabel={(certificate, index) =>
      "title" in certificate
        ? `Go to certificate ${index + 1}: ${certificate.title}`
        : "View all certificates"
    }
    renderSlide={(certificate) =>
      "title" in certificate ? (
        <CertificadoCard
          title={certificate.title}
          platform={certificate.platform}
          url={certificate.url}
          logo={certificate.logo}
          imageSrc={certificate.imageSrc}
          imageAlt={certificate.imageAlt}
          badges={certificate.badges}
          animated={false}
        />
      ) : (
        <ViewAllCard
          to="/certificados"
          label="View all certificates"
          image="/section-heroes/certificates.webp"
        />
      )
    }
  />
);
