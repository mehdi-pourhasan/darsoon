import { Suspense } from "react";
import { getTranslations } from "next-intl/server";
import {
  EditProfilePanel,
  EditProfilePanelSkeleton,
} from "@/features/user/components/edit-profile-panel";

async function EditProfileHeading() {
  const t = await getTranslations();
  return <h1 className="mb-6 text-3xl font-semibold">{t("editProfile")}</h1>;
}

export default function EditProfilePage() {
  return (
    <main className="mx-auto max-w-5xl px-4 py-16">
      <Suspense fallback={null}>
        <EditProfileHeading />
      </Suspense>
      <Suspense fallback={<EditProfilePanelSkeleton />}>
        <EditProfilePanel />
      </Suspense>
    </main>
  );
}
