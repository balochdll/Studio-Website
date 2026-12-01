import { DoorPage, doorMetadata } from "@/components/door/DoorPage";

export const metadata = doorMetadata("agency-partners");

export default function Page() {
  return <DoorPage slug="agency-partners" />;
}
