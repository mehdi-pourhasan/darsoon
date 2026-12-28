import type { CurrentUser } from "./user";
import { CurrentUserLoadStatus } from "./current-user-load-status";

export type CurrentUserReady = {
  status: CurrentUserLoadStatus.Ready;
  user: CurrentUser;
};

export type CurrentUserAnonymous = {
  status: CurrentUserLoadStatus.Anonymous;
};

export type CurrentUserUnavailable = {
  status: CurrentUserLoadStatus.Unavailable;
};

export type CurrentUserLoad = CurrentUserReady | CurrentUserAnonymous | CurrentUserUnavailable;
