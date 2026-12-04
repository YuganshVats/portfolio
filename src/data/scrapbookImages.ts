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
  mobileTop?: string;
  mobileBottom?: string;
  mobileLeft?: string;
  mobileRight?: string;
  mobileWidth?: number;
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
    mobileTop: "1%",
    mobileLeft: "-5%",
    mobileWidth: 118,
    width: 225,
    rotate: -11,
    pin: "white",
    delay: 0,
  },
  {
    src: "/images/scrap-paper.jpg",
    alt: "Open book and notes photograph",
    top: "3%",
    left: "23%",
    mobileTop: "28%",
    mobileLeft: "-7%",
    mobileWidth: 108,
    width: 185,
    rotate: 7,
    pin: "white",
    delay: 0.15,
  },
  {
    src: "/images/scrap-travel.jpg",
    alt: "Sample travel photograph",
    top: "45%",
    left: "1%",
    mobileBottom: "14%",
    mobileLeft: "-6%",
    mobileWidth: 114,
    width: 200,
    rotate: 8,
    pin: "white",
    delay: 0.3,
  },
  {
    src: "/images/scrap-campus.jpg",
    alt: "Campus moment photograph",
    bottom: "2%",
    left: "43%",
    mobileBottom: "-2%",
    mobileLeft: "26%",
    mobileWidth: 104,
    width: 180,
    rotate: -4,
    pin: "white",
    delay: 0.45,
  },
  {
    src: "/images/scrap-friends.jpg",
    alt: "Friends cafe moment photograph",
    top: "5%",
    right: "3%",
    mobileTop: "2%",
    mobileRight: "-5%",
    mobileWidth: 122,
    width: 215,
    rotate: -7,
    pin: "white",
    delay: 0.25,
  },
  {
    src: "/images/project-06.jpg",
    alt: "Vibrant outdoor photograph",
    top: "26%",
    right: "2%",
    mobileTop: "32%",
    mobileRight: "-7%",
    mobileWidth: 108,
    width: 205,
    rotate: 9,
    pin: "white",
    delay: 0.4,
  },
  {
    src: "/images/scrap-objects.jpg",
    alt: "Camera still life photograph",
    bottom: "4%",
    right: "3%",
    mobileBottom: "16%",
    mobileRight: "-5%",
    mobileWidth: 112,
    width: 195,
    rotate: -8,
    pin: "white",
    delay: 0.55,
  },
];

export const linkedinPhotos: ScrapPhoto[] = [
  {
    src: "/images/project-02.jpg",
    alt: "Workspace laptop photograph",
    top: "5%",
    left: "2%",
    mobileTop: "1%",
    mobileLeft: "-6%",
    mobileWidth: 112,
    width: 210,
    rotate: -9,
    pin: "blue",
    delay: 0.15,
  },
  {
    src: "/images/scrap-campus.jpg",
    alt: "Campus portrait circle",
    top: "6%",
    left: "22%",
    mobileTop: "38%",
    mobileLeft: "-8%",
    mobileWidth: 96,
    width: 160,
    rotate: -4,
    circle: true,
    delay: 0.3,
  },
  {
    src: "/images/scrap-desk.jpg",
    alt: "Studio desk photograph",
    top: "4%",
    right: "3%",
    mobileTop: "1%",
    mobileRight: "-6%",
    mobileWidth: 112,
    width: 210,
    rotate: 8,
    pin: "blue",
    delay: 0.25,
  },
  {
    src: "/images/project-03.jpg",
    alt: "Design showcase photograph",
    bottom: "5%",
    right: "2%",
    mobileBottom: "2%",
    mobileRight: "-6%",
    mobileWidth: 108,
    width: 200,
    rotate: -7,
    pin: "white",
    delay: 0.45,
  },
];

export const githubPhotos: ScrapPhoto[] = [
  {
    src: "/images/project-04.jpg",
    alt: "Night coding scene",
    top: "5%",
    left: "2%",
    mobileTop: "1%",
    mobileLeft: "-6%",
    mobileWidth: 112,
    width: 210,
    rotate: -8,
    pin: "white",
    delay: 0.15,
  },
  {
    src: "/images/scrap-night.jpg",
    alt: "Late night city circle",
    top: "6%",
    right: "22%",
    mobileTop: "38%",
    mobileRight: "-8%",
    mobileWidth: 96,
    width: 160,
    rotate: 5,
    circle: true,
    delay: 0.3,
  },
  {
    src: "/images/project-05.jpg",
    alt: "Developer hardware photograph",
    top: "5%",
    right: "3%",
    mobileTop: "1%",
    mobileRight: "-6%",
    mobileWidth: 112,
    width: 205,
    rotate: 9,
    pin: "white",
    delay: 0.25,
  },
  {
    src: "/images/project-01.jpg",
    alt: "Architectural structure photograph",
    bottom: "4%",
    right: "3%",
    mobileBottom: "2%",
    mobileLeft: "-6%",
    mobileWidth: 108,
    width: 200,
    rotate: -6,
    pin: "white",
    delay: 0.45,
  },
];
