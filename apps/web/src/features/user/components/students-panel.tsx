import { io } from "next/cache";
import { getTranslations } from "next-intl/server";
import { ACCOUNT_STUDENTS_ADD_PATH, ACCOUNT_STUDENTS_PATH } from "@/constants/routes";
import { loadLearners } from "@/features/user/learner-queries";
import { loadCurrentUser } from "@/features/user/user-queries";
import { Link } from "@darsikhoon/frontend-shared/i18n/navigation";
import { CurrentUserLoadStatus } from "@darsikhoon/frontend-shared/models/current-user-load-status";

export async function StudentsPanel() {
  await io();
  const t = await getTranslations();
  const load = await loadCurrentUser();
  if (load.status === CurrentUserLoadStatus.Unavailable) return <p>{t("apiDown")}</p>;
  if (load.status === CurrentUserLoadStatus.Anonymous) return <p>{t("accountEmpty")}</p>;
  if (!load.user.emailConfirmed) return <p>{t("confirmEmailNotice")}</p>;

  const learners = await loadLearners();
  if (learners === null) return <p>{t("apiDown")}</p>;

  return (
    <div className="flex max-w-xl flex-col gap-4">
      <Link href={ACCOUNT_STUDENTS_ADD_PATH} className="text-teal-800">
        {t("addStudent")}
      </Link>
      {learners.length === 0 ? <p>{t("studentsEmpty")}</p> : null}
      <ul className="flex flex-col gap-3">
        {learners.map((learner) => (
          <li key={learner.id} className="rounded-2xl bg-white p-4 shadow-sm">
            <Link href={`${ACCOUNT_STUDENTS_PATH}/${learner.id}`}>
              {learner.firstName} {learner.lastName}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function StudentsPanelSkeleton() {
  return <div className="h-40 max-w-xl animate-pulse rounded-2xl bg-white" />;
}
