import type { LocationOption } from "@darsikhoon/frontend-shared/models/location";
import type { AccountProfile } from "@/models/profile";

export type ProfileFormProps = {
  profile: AccountProfile;
  countries: LocationOption[];
};
