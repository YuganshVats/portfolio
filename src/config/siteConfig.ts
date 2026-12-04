/**
 * EDIT THIS FILE to change your name, links, song, and portrait.
 * Every value marked PLACEHOLDER should be replaced with your real information.
 * Do not add claims (jobs, stats, awards) here unless they are true.
 */

export type Track = {
  id: string;
  title: string;
  artist: string;
  cover: string;
  /** Public path. Replace the file in /public/audio with a royalty-free MP3 or WAV you have rights to. */
  src: string;
};

export const siteConfig = {
  name: "Yugansh Vats",
  shortName: "YV",
  location: "Jhansi, India", // PLACEHOLDER: change if you want a different line
  email: "yuagnshvats@gmail.com", // PLACEHOLDER: replace with your email
  tagline:
    "I design, develop & build digital experiences that make ideas come alive.",
  bio: "I'm a developer, creative thinker, and technology enthusiast who loves turning ideas into meaningful digital experiences.",
  about:
    "I like the stretch between an idea and the thing someone can actually use — the type, the timing, and the small decisions that make an interface feel considered.",
  interests: ["Interfaces", "Creative coding", "Typography", "Systems", "Making"],
  instagram: {
    username: "yuganshvats", // PLACEHOLDER
    url: "https://instagram.com/yuganshvats", // PLACEHOLDER: your Instagram URL
  },
  linkedin: {
    name: "Yugansh Vats",
    url: "https://www.linkedin.com/in/yuganshvats", // PLACEHOLDER: your LinkedIn URL
    intro:
      "Building connections, sharing ideas, learning from people, and growing together.",
  },
  github: {
    // Public login used by the GitHub section. The repo list is fetched live — it is not hardcoded.
    username: "yuganshvats", // PLACEHOLDER: replace if this is not your account
    url: "https://github.com/yuganshvats",
  },
  /**
   * PLACEHOLDER AUDIO
   * These two files are original tones generated for this page (not commercial songs).
   * Drop your own royalty-free file into /public/audio and point `src` at it.
   * Never upload copyrighted music you do not have rights to.
   */
  tracks: [
    {
      id: "soft-static",
      title: "Soft Static",
      artist: "Original tone",
      cover: "/images/album-01.jpg",
      src: "/audio/soft-static.wav",
    },
    {
      id: "night-window",
      title: "Night Window",
      artist: "Original tone",
      cover: "/images/album-02.jpg",
      src: "/audio/night-window.wav",
    },
  ] satisfies Track[],
  profileImage: "/images/profile.jpg", // PLACEHOLDER: replace file or path
  resumeUrl: "/resume.pdf", // PLACEHOLDER: upload your resume to public/resume.pdf
  intro: {
    oncePerSession: false,
    storageKey: "yv-intro-seen",
  },
} as const;
