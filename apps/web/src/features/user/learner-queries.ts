import "server-only";

import { API_ACCOUNT_LEARNERS_PATH } from "@/constants/api";
import { loadSessionJson } from "@/lib/queries/load-session-json";
import { mapLearner, mapLearnerList } from "@/models/learner";
import type { Learner } from "@/models/learner";

export async function loadLearners(): Promise<Learner[] | null> {
  return loadSessionJson(API_ACCOUNT_LEARNERS_PATH, mapLearnerList);
}

export async function loadLearner(learnerId: string): Promise<Learner | null> {
  return loadSessionJson(`${API_ACCOUNT_LEARNERS_PATH}/${learnerId}`, mapLearner);
}
