import createNextIntlPlugin from "next-intl/plugin";
import { darsikhoonNextConfig } from "@darsikhoon/frontend-shared/next-config";

const withNextIntl = createNextIntlPlugin("./src/i18n/request.ts");
export default withNextIntl(darsikhoonNextConfig);
