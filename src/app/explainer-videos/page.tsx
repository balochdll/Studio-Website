import { DoorPage, doorMetadata } from "@/components/door/DoorPage";

export const metadata = doorMetadata("explainer-videos");

export default function Page() {
  return <DoorPage slug="explainer-videos" />;
}
