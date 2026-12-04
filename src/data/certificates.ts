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
    name: "Certificate Name 01 (Placeholder)",
    image: "/images/scrap-paper.jpg",
    alt: "Certificate 01 placeholder preview",
  },
  {
    id: "cert-02",
    name: "Certificate Name 02 (Placeholder)",
    image: "/images/project-02.jpg",
    alt: "Certificate 02 placeholder preview",
  },
  {
    id: "cert-03",
    name: "Certificate Name 03 (Placeholder)",
    image: "/images/project-03.jpg",
    alt: "Certificate 03 placeholder preview",
  },
  {
    id: "cert-04",
    name: "Certificate Name 04 (Placeholder)",
    image: "/images/project-04.jpg",
    alt: "Certificate 04 placeholder preview",
  },
];
