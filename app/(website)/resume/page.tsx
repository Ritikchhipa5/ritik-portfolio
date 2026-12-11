import { getSiteImages } from "@/api/site-images";
import ResumeClient from "@/app/(website)/resume/resume-client";

// Fallback when no PDF is uploaded in Studio → Site Images → Resume.
const DRIVE_RESUME_URL =
  "https://drive.google.com/file/d/12tYObdNLg1WK6QHrNHVaUt-wSpFGH4-t/view";

export default async function Page() {
  const { resumeUrl } = await getSiteImages();
  return (
    <ResumeClient
      downloadUrl={
        resumeUrl ? `${resumeUrl}?dl=Ritik-Chhipa-Resume.pdf` : DRIVE_RESUME_URL
      }
    />
  );
}
