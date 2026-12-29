# بورتوفوليو أشرف عبدالبصير

Next.js (static export) + TypeScript + anime.js. عربي على `/` وإنجليزي على `/en/`.

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # الموقع الجاهز في out/
```

- **الكلام والمشاريع:** كله في `src/content.ts` (نسخة `ar` ونسخة `en`).
- **الصور:** في `public/work`، وكل صورة عريضة ليها نسخة `-640.webp` للموبايل.
- **الحركة:** `src/components/Motion.tsx`، كلها مربوطة بالسكرول، وبتقف لو الزائر مفعّل "تقليل الحركة".
- **الدومين:** Vercel بيظبطه لوحده. لو ركّبت دومين خاص، حط `NEXT_PUBLIC_SITE_URL` في إعدادات المشروع.
