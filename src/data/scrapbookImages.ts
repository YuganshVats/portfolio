/**
 * Sample photographs for the scrapbook scenes.
 * Organically scattered around the outer edges with clear negative space around the centre.
 */

export type ScrapPhoto = {
  src: string;
  alt: string;
  top?: string;
  bottom?: string;
  left?: string;
  right?: string;
  width: number;
  rotate: number;
  pin?: "white" | "blue" | "warm";
  circle?: boolean;
  delay: number;
  hideOnMobile?: boolean;
};

export const instagramPhotos: ScrapPhoto[] = [
  {
    src: "/images/scrap-desk.jpg",
    alt: "Workspace scrapbook photograph",
    top: "6%",
    left: "2%",
    width: 215,
    rotate: -11,
    pin: "white",
    delay: 0,
  },
  {
    src: "/images/scrap-paper.jpg",
    alt: "Open book and notes photograph",
    top: "3%",
    left: "23%",
    width: 175,
    rotate: 7,
    pin: "white",
    delay: 0.15,
    hideOnMobile: true,
  },
  {
    src: "/images/scrap-travel.jpg",
    alt: "Sample travel photograph",
    top: "45%",
    left: "1%",
    width: 190,
    rotate: 8,
    pin: "white",
    delay: 0.3,
    hideOnMobile: true,
  },
  {
    src: "/images/scrap-campus.jpg",
    alt: "Campus moment photograph",
    bottom: "2%",
    left: "43%",
    width: 170,
    rotate: -4,
    pin: "white",
    delay: 0.45,
    hideOnMobile: true,
  },
  {
    src: "/images/scrap-friends.jpg",
    alt: "Friends cafe moment photograph",
    top: "5%",
    right: "18%",
    width: 205,
    rotate: -7,
    pin: "white",
    delay: 0.25,
  },
  {
    src: "/images/project-06.jpg",
    alt: "Vibrant outdoor photograph",
    top: "26%",
    right: "2%",
    width: 195,
    rotate: 9,
    pin: "white",
    delay: 0.4,
    hideOnMobile: true,
  },
  {
    src: "/images/scrap-objects.jpg",
    alt: "Camera still life photograph",
    bottom: "4%",
    right: "3%",
    width: 185,
    rotate: -8,
    pin: "white",
    delay: 0.55,
    hideOnMobile: true,
  },
];

export const linkedinPhotos: ScrapPhoto[] = [
  {
    src: "/images/project-02.jpg",
    alt: "Workspace laptop photograph",
    top: "5%",
    left: "2%",
    width: 200,
    rotate: -9,
    pin: "blue",
    delay: 0.15,
    hideOnMobile: true,
  },
  {
    src: "/images/scrap-campus.jpg",
    alt: "Campus portrait circle",
    top: "6%",
    left: "22%",
    width: 150,
    rotate: -4,
    circle: true,
    delay: 0.3,
    hideOnMobile: true,
  },
  {
    src: "/images/scrap-desk.jpg",
    alt: "Studio desk photograph",
    top: "4%",
    right: "3%",
    width: 200,
    rotate: 8,
    pin: "blue",
    delay: 0.25,
    hideOnMobile: true,
  },
  {
    src: "/images/project-03.jpg",
    alt: "Design showcase photograph",
    bottom: "5%",
    right: "2%",
    width: 190,
    rotate: -7,
    pin: "white",
    delay: 0.45,
    hideOnMobile: true,
  },
];

export const githubPhotos: ScrapPhoto[] = [
  {
    src: "/images/project-04.jpg",
    alt: "Night coding scene",
    top: "5%",
    left: "2%",
    width: 200,
    rotate: -8,
    pin: "white",
    delay: 0.15,
    hideOnMobile: true,
  },
  {
    src: "/images/scrap-night.jpg",
    alt: "Late night city circle",
    top: "6%",
    right: "22%",
    width: 150,
    rotate: 5,
    circle: true,
    delay: 0.3,
    hideOnMobile: true,
  },
  {
    src: "/images/project-05.jpg",
    alt: "Developer hardware photograph",
    top: "5%",
    right: "3%",
    width: 195,
    rotate: 9,
    pin: "white",
    delay: 0.25,
    hideOnMobile: true,
  },
  {
    src: "/images/project-01.jpg",
    alt: "Architectural structure photograph",
    bottom: "4%",
    right: "3%",
    width: 190,
    rotate: -6,
    pin: "white",
    delay: 0.45,
    hideOnMobile: true,
  },
];
