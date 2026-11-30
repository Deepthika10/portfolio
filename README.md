# Deepthika Thota — Portfolio

A responsive personal portfolio built with Next.js App Router, React, TypeScript, Tailwind CSS, Lucide icons, and Framer Motion.

## Run locally

```powershell
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). Create a production build with `npm run build`, then serve it with `npm start`.

## Resume

The navigation and hero download buttons download `public/Deepthika-Thota-Resume.html`. It is a print-friendly resume; use the browser's print dialog to save a PDF.

## Contact form setup

The form performs browser-side validation only. It intentionally does not claim to send or store messages. To enable delivery, connect its submit handler in `app/page.tsx` to a server-side route or a trusted form/email provider. Keep provider credentials on the server and never expose them in browser code.

## Deploy to Vercel

Import this repository into Vercel and use the detected Next.js defaults. Vercel will install dependencies and run the production build. Configure a contact endpoint before advertising the form as a message channel.
