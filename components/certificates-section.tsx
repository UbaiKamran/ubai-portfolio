import { CertificateCard } from "@/components/certificate-card";
import { Title } from "@/components/motion";
import { CERTIFICATES } from "@/lib/certificates";

export function CertificatesSection() {
  return (
    <section id="certificates" className="py-24 sm:py-32" aria-labelledby="certificates-title">
      <div className="wrap">
        <Title id="certificates-title">Certifications</Title>
        <div className="mt-14 grid gap-16 lg:grid-cols-2 lg:gap-12">
          {CERTIFICATES.map((certificate) => (
            <CertificateCard key={certificate.title} {...certificate} />
          ))}
        </div>
      </div>
    </section>
  );
}
