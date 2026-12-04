/**
 * PLACEHOLDER: replace every entry with your real education and internship details.
 * Nothing here is a claim about Yugansh's history.
 */

export type TimelineIcon = "school" | "college" | "internship";

export type TimelineItem = {
  id: string;
  label: string;
  institution: string;
  role: string;
  duration: string;
  description: string;
  icon: TimelineIcon;
  logo?: string;
  side: "left" | "right";
};

export const timeline: TimelineItem[] = [
  {
    id: "school",
    label: "Schooling",
    institution: "Daya Wati Modi Public School, Modinagar",
    role: "Education details / Qualification", // PLACEHOLDER
    duration: "Year — Year", // PLACEHOLDER
    description: "Add details about your schooling, stream, and key subjects.", // PLACEHOLDER
    icon: "school",
    logo: "/images/logos/dwmps.png",
    side: "left",
  },
  {
    id: "college",
    label: "College",
    institution: "SRM, Modinagar",
    role: "Course or Qualification", // PLACEHOLDER
    duration: "Year — Year", // PLACEHOLDER
    description: "Add details about your degree, coursework, and academic focus.", // PLACEHOLDER
    icon: "college",
    logo: "/images/logos/srm.png",
    side: "right",
  },
  {
    id: "internship",
    label: "Internship",
    institution: "Company Name", // PLACEHOLDER
    role: "Role / Position", // PLACEHOLDER
    duration: "Month Year — Month Year", // PLACEHOLDER
    description: "Add a short description of what you built, learned, and contributed.", // PLACEHOLDER
    icon: "internship",
    logo: "/images/logos/company-placeholder.svg", // PLACEHOLDER: replace with company logo
    side: "left",
  },
];
