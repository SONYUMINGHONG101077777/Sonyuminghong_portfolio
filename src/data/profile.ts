// ✏️ កែព័ត៌មានទាំងអស់នៅទីនេះ — មិនចាំបាច់កែ component ទេ
import type { IconType } from "react-icons";
import {
  FaFacebookF,
  FaGithub,
  FaInstagram,
  SiLaravel,   // ← បន្ថែម
  SiPhp,       // ← (ជាជម្រើស)
  SiMysql,
  FaTelegramPlane,
  FaYoutube,
} from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import {
  SiReact,
  SiTailwindcss,
  SiTypescript,
  SiJavascript,
  SiNodedotjs,
  SiGit,
  SiFigma,
  SiLaravel,   // ← បន្ថែម
  SiPhp,       // ← (ជាជម្រើស)
  SiMysql,
} from "react-icons/si";
import { TbBrandAdobePhotoshop } from "react-icons/tb";

export interface SocialLink {
  name: string;
  url: string;
  icon: IconType;
}

export interface Skill {
  name: string;
  icon: IconType;
  color: string;
}

export interface Project {
  title: string;
  description: string;
  image: string;
  tags: string[];
  demo?: string;
  repo?: string;
}

export const profile = {
  name: "Son yuminghong",
  role: "Web Developer",
  tagline: "ខ្ញុំបង្កើតគេហទំព័រដែលស្អាត លឿន និងងាយប្រើ។",
  photo: "/profile.png", // ដាក់រូបរបស់អ្នកនៅ public/ រួចប្តូរឈ្មោះទីនេះ ឧ. "/me.jpg"
  email: "youhong3133@gmail.com",
  phone: "+855 97 313 397",
  location: "ភ្នំពេញ, កម្ពុជា",
  cv: "", // ឧ. "/cv.pdf" (ទុកទទេ ប្រសិនបើមិនមាន)
  about: [
    "សួស្តី! ខ្ញុំជាអ្នកអភិវឌ្ឍន៍ Frontend ដែលស្រលាញ់ការបង្កើតបទពិសោធន៍អ្នកប្រើប្រាស់ល្អៗ។ ខ្ញុំធ្វើការជាមួយ React, TypeScript និង Tailwind CSS ជារៀងរាល់ថ្ងៃ។",
    "ខ្ញុំចូលចិត្តរៀនបច្ចេកវិទ្យាថ្មីៗ ធ្វើការជាក្រុម និងសរសេរកូដដែលស្អាត ងាយថែទាំ។ ពេលទំនេរ ខ្ញុំចូលចិត្តអានសៀវភៅ និងចែករំលែកចំណេះដឹង។",
  ],
  stats: [
    { label: "ឆ្នាំបទពិសោធន៍", value: "1" },
    { label: "គម្រោងបានបញ្ចប់", value: "5+" },
    { label: "អតិថិជនពេញចិត្ត", value: "15+" },
  ],
};

export const socials: SocialLink[] = [
  { name: "GitHub", url: "https://github.com/SONYUMINGHONG101077777", icon: FaGithub },
  { name: "Facebook", url: "https://www.facebook.com/sunyou.menghong.7", icon: FaFacebookF },
  { name: "Telegram", url: "https://t.me/son_yuminghong", icon: FaTelegramPlane },
  { name: "Instagram", url: "https://www.instagram.com/yuminghong_sn?knvt=MWxvMnJzMHh0ZTIwdg%3D%3D&utm_source=qr", icon: FaInstagram },
  { name: "YouTube", url: "https://www.youtube.com/@yuuminghong3131", icon: FaYoutube },
];

export const skills: Skill[] = [
  { name: "React", icon: SiReact, color: "text-sky-400" },
  { name: "TypeScript", icon: SiTypescript, color: "text-blue-400" },
  { name: "Tailwind CSS", icon: SiTailwindcss, color: "text-cyan-400" },
  { name: "JavaScript", icon: SiJavascript, color: "text-yellow-400" },
  { name: "Node.js", icon: SiNodedotjs, color: "text-green-500" },
  { name: "Git", icon: SiGit, color: "text-orange-500" },
  { name: "Figma", icon: SiFigma, color: "text-pink-400" },
  { name: "Laravel", icon: SiLaravel, color: "text-red-500" },
  { name: "PHP", icon: SiPhp, color: "text-indigo-400" },
  { name: "MySQL", icon: SiMysql, color: "text-sky-500" },
  { name: "Photoshop", icon: TbBrandAdobePhotoshop, color: "text-blue-400" },
];

export const projects: Project[] = [
  {
    title: "RentKh",
    description: "RentKh – My StartUp Your Trusted Property Rental Platform in Cambodia",
    image: "https://rentkh.pages.dev/logo-icon.png",
    tags: ["React", "Node.js", "TypeScript", "Tailwind", "API", "PHP", "Laravel", "MySQL"],
    demo: "https://rentkh.pages.dev/",
    repo: "https://github.com/SONYUMINGHONG101077777/Rentkh_frontend.git",
  },
  {
    title: "Palmtechnology",
    description: "Palm Technology Co.,Ltd -Palm Business Management System for Mobile Phone Buying and Selling",
    image: "Palm.png",
    tags: ["React", "Node.js", "TypeScript", "Tailwind"],
    demo: "https://demo.palmtechnology.net/",
    repo: "https://github.com/YenSavy/webiste_palm_digital_mart.git",
  },
  {
    title: "Weather Dashboard",
    description: "ផ្ទាំងព្យាករណ៍អាកាសធាតុ ជាមួយ chart និងផែនទី។",
    image: "https://picsum.photos/seed/weather/800/500",
    tags: ["TypeScript", "API"],
    demo: "https://example.com",
    repo: "https://github.com/yourname/weather",
  },
];
