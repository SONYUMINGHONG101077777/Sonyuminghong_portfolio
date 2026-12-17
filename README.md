# Portfolio (React + Vite + Tailwind CSS v4 + TypeScript)

## ចាប់ផ្តើម
```bash
npm install
npm run dev      # បើក http://localhost:5173
npm run build    # build សម្រាប់ production (ចេញក្នុង dist/)
```

## កែព័ត៌មានរបស់អ្នក
- **ទាំងអស់នៅក្នុង `src/data/profile.ts`**: ឈ្មោះ, តួនាទី, អ៊ីមែល, តំណភ្ជាប់ social, ជំនាញ, គម្រោង។
- **រូបថត**: ដាក់រូបរបស់អ្នកក្នុង `public/` (ឧ. `public/me.jpg`) រួចប្តូរ `photo: "/me.jpg"`។
- **CV**: ដាក់ `public/cv.pdf` រួចកំណត់ `cv: "/cv.pdf"`។
- **Social icon ថ្មី**: បន្ថែមក្នុង array `socials` ដោយប្រើ icon ពី `react-icons`។
- **ពណ៌**: ប្តូរ `indigo` / `pink` នៅក្នុង components តាមចិត្ត។

## Deploy
ដាក់ឲ្យដំណើរការឥតគិតថ្លៃលើ Vercel, Netlify ឬ GitHub Pages (build command: `npm run build`, output: `dist`)។
