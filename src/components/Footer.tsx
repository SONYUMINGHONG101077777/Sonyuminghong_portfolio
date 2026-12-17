import { profile } from "../data/profile";

export default function Footer() {
  return (
    <footer className="border-t border-line px-6 py-8 text-center text-sm text-faint">
      © {new Date().getFullYear()} {profile.name}. រក្សាសិទ្ធិគ្រប់យ៉ាង។
    </footer>
  );
}
