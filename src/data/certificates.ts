/**
 * PLACEHOLDER: Replace each entry with your real certificate names and images.
 * Add your certificate image files under /public/images/ and update `image`.
 */

export type CertificateItem = {
  id: string;
  name: string;
  image: string;
  alt: string;
};

export const certificates: CertificateItem[] = [
  {
    id: "cert-01",
    name: "Generative AI and LLMs: Architecture and DataPreparation",
    image: "/images/certificates/co.jpg",
    alt: "Certificate 01 placeholder preview",
  },
  {
    id: "cert-02",
    name: "SAP",
    image: "/images/certificates/sap.jpg",
    alt: "Certificate 02 placeholder preview",
  },
  {
    id: "cert-03",
    name: "Java",
    image: "/images/certificates/java.jpg",
    alt: "Certificate 03 placeholder preview",
  },
  {
    id: "cert-04",
    name: "Python",
    image: "/images/certificates/python.jpg",
    alt: "Certificate 04 placeholder preview",
  },
];
