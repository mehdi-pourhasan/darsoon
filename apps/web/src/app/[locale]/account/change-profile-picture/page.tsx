import { Suspense } from "react";
import { getTranslations } from "next-intl/server";
import { PhotoPanel, PhotoPanelSkeleton } from "@/features/user/components/photo-panel";

async function PhotoHeading() {
  const t = await getTranslations();
  return <h1 className="mb-6 text-3xl font-semibold">{t("changePhoto")}</h1>;
}

export default function ChangeProfilePicturePage() {
  return (
    <main className="mx-auto max-w-5xl px-4 py-16">
      <Suspense fallback={null}>
        <PhotoHeading />
      </Suspense>
      <Suspense fallback={<PhotoPanelSkeleton />}>
        <PhotoPanel />
      </Suspense>
    </main>
  );
}
