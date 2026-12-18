// ✏️ ទិន្នន័យថ្មី៖ ប្រវត្តិសិក្សា, វីដេអូ YouTube, រូបភាព — កែនៅទីនេះ

export interface Education {
  school: string;
  degree: string;
  period: string;
  location?: string;
  description?: string;
  current?: boolean; // កំពុងសិក្សា
}

export interface VideoItem {
  title: string;
  description?: string;
  /** បិទភ្ជាប់តំណ YouTube ណាមួយ: youtube.com/watch?v=..., youtu.be/..., /shorts/... */
  url: string;
}

export interface GalleryItem {
  src: string;
  caption?: string;
}

export const education: Education[] = [
  {
    school: "ACLEDA University of Business - Cambodia",
    degree: "បរិញ្ញាបត្រ ព័ត៌មានវិទ្យា (Computer Science Engineering)",
    period: "2024 – បច្ចុប្បន្ន",
    location: "ភ្នំពេញ, កម្ពុជា",
    description: "សិក្សាអំពីការសរសេរកម្មវិធី មូលដ្ឋានទិន្នន័យ បណ្តាញ និងវិស្វកម្មកម្មវិធី។",
    current: true,
  },
  {
    school: "Pusta High School",
    degree: "សញ្ញាបត្រមធ្យមសិក្សាទុតិយភូមិ",
    period: "2020 – 2023",
    location: "ពោធិ៍សាត់ , Cambodia",
    description: "បញ្ចប់ជាមួយនិទ្ទេស C ហើយចូលរួមក្លឹបកុំព្យូទ័រ។",
  },
    {
    school: "ពោធិ៍សាត់ program",
    degree: "សញ្ញាបត្រមវគ្គខ្លីរបស់ក្រសួងអប់រំ បណ្តុះបណ្តាល ជំនាញវរចនាកុំព្យូទ័រ (Computer Design) រយះពេល ៦ ខែ",
    period: "2023",
    location: "ពោធិ៍សាត់ , Cambodia",
    description: "បញ្ចប់ជាមួយននិងសញ្ញាបត្រមវគ្គខ្លីរបស់ក្រសួងអប់រំ។",
  },
];

export const channel = {
  name: "ឆានែល YouTube របស់ខ្ញុំ",
  url: "https://www.youtube.com/@yuuminghong3131",
};

export const videos: VideoItem[] = [
  {
    title: "A Day in My Life | Weekend Vlog in Cambodia 🇰🇭",
    description: "A glimpse into my weekend life as a Software Engineer and Web Developer in Cambodia. From daily routines and personal growth to relaxing and enjoying the little moments in life.",
    url: "https://www.youtube.com/watch?v=S7GvLeDvrN8&t=2s",
  },
  {
    title: "Day in My Life as a Web Developer Intern in Cambodia 🇰🇭",
    description: "Join me as I balance university life, coding, web development, and my internship. This vlog captures my daily routine, learning journey, and growth as a developer.",
    url: "https://www.youtube.com/watch?v=f7Jk_B18KMY",
  },
  {
    title: "CHALLENGE TRADE: $4 TO $400",
    description: "Trade challenge where I turn $4 into $400 in a week. Follow my journey as I navigate the ups and downs of trading, learning valuable lessons along the way.",
    url: "https://www.youtube.com/watch?v=8nRUZTEMtgE&t=18s",
  },
];

// ដាក់រូបរបស់អ្នកក្នុង public/gallery/ រួចប្តូរ src ទៅ "/gallery/1.jpg" ...
export const gallery: GalleryItem[] = [
  { src: "photo_1_2026-12-18_10-08-06.jpg", caption: "ពេលវេលាល្អ ១" },
  { src: "photo_2_2026-12-18_10-08-06.jpg", caption: "ពេលវេលាល្អ ២" },
  { src: "photo_3_2026-12-18_10-08-06.jpg", caption: "ពេលវេលាល្អ ៣" },
  { src: "photo_4_2026-12-18_10-08-06.jpg", caption: "ពេលវេលាល្អ ៤" },
  { src: "photo_5_2026-12-18_10-08-06.jpg", caption: "ពេលវេលាល្អ ៥" },
  { src: "Minghong.jpg", caption: "ពេលវេលាល្អ ៦" },
];
