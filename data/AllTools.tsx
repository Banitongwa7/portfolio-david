import { HiColorSwatch } from "react-icons/hi";
import { FaHeadphones, FaStickyNote, FaImage, FaLock } from "react-icons/fa";
import { IoQrCode } from "react-icons/io5";
import { GrTextAlignFull } from "react-icons/gr";
import { LuSpeech, LuAudioLines } from "react-icons/lu";
import { FiBarChart2 } from "react-icons/fi";
import type { ToolType } from "@/types/types";
import Cover from "./../public/tools/cover.jpeg";
import { MdHub } from "react-icons/md";

// Only what lists and pages need to describe a tool. The tools themselves are
// loaded on demand by components/tools/ToolView.tsx, so a page that lists
// tools never downloads their code (jsPDF, PeerJS, PartySocket...).
const AllTools: ToolType[] = [
  {
    id: "0001",
    name: "Color Generator",
    description:
      "A tool to generate color palettes. It helps you to find the perfect color combination for your project or design.",
    icon: <HiColorSwatch />,
    slug: "/tools/color-generator",
    seo: {
      title: "Color Palette Generator: Tints and Shades from a Hex Code",
      description:
        "Enter a hex color and get a full palette of lighter tints and darker shades, in steps of 10%. Click any color to copy its hex code. Free to use.",
    },
    developer: "David B.",
    publishedAt: "2025-04-26",
    coverImage: Cover.src,
  },
  {
    id: "0002",
    name: "Lofi Space",
    description:
      "A relaxing lofi music player with ambient sounds to help you focus and unwind.",
    icon: <FaHeadphones />,
    slug: "/tools/lofi-space",
    seo: {
      title: "Lofi Space: Lofi Music with Rain, Waves and Thunder",
      description:
        "Play lofi music and mix in rain, wind, waves and thunder, each with its own volume, to focus on work or study. Free, right in your browser.",
    },
    developer: "David B.",
    publishedAt: "2025-09-27",
    coverImage: Cover.src,
  },
  {
    id: "0003",
    name: "QR Code Generator",
    description: "Create and download QR codes instantly.",
    icon: <IoQrCode />,
    slug: "/tools/qr-code-generator",
    seo: {
      title: "Free QR Code Generator: Download as PNG, SVG or PDF",
      description:
        "Turn any link or text into a QR code, choose its size and download it as a PNG, SVG or PDF file. Free, with no account needed.",
    },
    developer: "David B.",
    publishedAt: "2025-09-28",
    coverImage: Cover.src,
  },
  {
    id: "0004",
    name: "Sticky Notes",
    description:
      "A simple and intuitive sticky notes app to jot down your thoughts and ideas.",
    icon: <FaStickyNote />,
    slug: "/tools/sticky-notes",
    seo: {
      title: "Online Sticky Notes: Free, Draggable and Auto-Saved",
      description:
        "Write colorful sticky notes and drag them around your board. They are saved in your browser, so you find them again on your next visit. Free.",
    },
    developer: "David B.",
    publishedAt: "2025-09-28",
    coverImage: Cover.src,
  },
  {
    id: "0005",
    name: "Image Compressor",
    description:
      "Compress images to reduce file size while maintaining quality.",
    icon: <FaImage />,
    slug: "/tools/image-compressor",
    seo: {
      title: "Free Image Compressor for JPG, PNG and WebP",
      description:
        "Make JPG, PNG, WebP and BMP images lighter by reducing their dimensions and quality. Compare before and after, then download. Nothing is uploaded.",
    },
    developer: "David B.",
    publishedAt: "2025-09-28",
    coverImage: Cover.src,
  },
  {
    id: "0006",
    name: "Text Analyzer",
    description:
      "Analyze your text to get insights like word count, character count, sentence count, and estimated reading time.",
    icon: <GrTextAlignFull />,
    slug: "/tools/text-analyzer",
    seo: {
      title: "Text Analyzer: Word, Character and Sentence Counter",
      description:
        "Paste or type a text to count its words, characters (without spaces) and sentences and estimate its reading time. Updates as you type. Free.",
    },
    developer: "David B.",
    publishedAt: "2025-09-28",
    coverImage: Cover.src,
  },
  {
    id: "0007",
    name: "Password Generator",
    description:
      "Generate strong and secure passwords to protect your online accounts.",
    icon: <FaLock />,
    slug: "/tools/password-generator",
    seo: {
      title: "Free Password Generator: Strong Random Passwords",
      description:
        "Create a strong random password of 6 to 64 characters with uppercase and lowercase letters, numbers and symbols, then copy it in one click. Free.",
    },
    developer: "David B.",
    publishedAt: "2025-09-29",
    coverImage: Cover.src,
  },
  {
    id: "0008",
    name: "Text to Speech",
    description:
      "Convert written text into spoken words using text-to-speech technology.",
    icon: <LuAudioLines />,
    slug: "/tools/text-to-speech",
    seo: {
      title: "Free Text to Speech: Read Text Aloud in Your Browser",
      description:
        "Paste a text, pick a language and a voice, and listen to it. Pause, resume or stop at any time. Free, using the voices of your own browser.",
    },
    developer: "David B.",
    publishedAt: "2025-09-29",
    coverImage: Cover.src,
  },
  {
    id: "0009",
    name: "Speech to Text",
    description:
      "Convert spoken words into written text using speech recognition technology.",
    icon: <LuSpeech />,
    slug: "/tools/speech-to-text",
    seo: {
      title: "Free Speech to Text: Type with Your Voice Online",
      description:
        "Speak into your microphone and see your words appear as text, ready to copy. Works in English, French, Spanish, Arabic and many other languages.",
    },
    developer: "David B.",
    publishedAt: "2025-11-11",
    coverImage: Cover.src,
  },
  // 0010 was the Fun Video Generator (Remotion), removed; see git history.
  {
    id: "0011",
    name: "WebRTC Hub",
    description: "Secure P2P File Transfer, Video & Audio Calls directly between devices.",
    icon: <MdHub />,
    slug: "/tools/webRTC-data-transfert",
    seo: {
      title: "WebRTC Hub: P2P File Transfer and Video Calls",
      description:
        "Send files and make video calls directly from one browser to another, encrypted with WebRTC. No account needed: share your ID and connect.",
    },
    developer: "David B.",
    publishedAt: "2025-11-24",
    coverImage: Cover.src,
  },
  {
    id: "0012",
    name: "Live Poll",
    description: "Create and participate in real-time polls with beautiful visualizations and instant results.",
    icon: <FiBarChart2 />,
    slug: "/tools/live-poll",
    seo: {
      title: "Live Poll Maker: Create a Free Poll with Instant Results",
      description:
        "Create a poll with up to 10 options, share its ID and watch the votes arrive in real time. Free and anonymous, with no account needed.",
    },
    developer: "David B.",
    publishedAt: "2025-12-04",
    coverImage: Cover.src,
  },
];

export default AllTools;
