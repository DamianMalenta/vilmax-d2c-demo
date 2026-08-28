import { redirect } from "next/navigation";

/**
 * Root — redirect do domyślnej wersji (v2 Editorial).
 * User może przełączać przez VersionSwitcher (floating, bottom-center).
 */
export default function RootPage() {
  redirect("/v2");
}
