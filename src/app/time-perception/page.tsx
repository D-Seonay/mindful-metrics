import { TestPage } from "@/components/TestPage";
import { testMetadata } from "@/lib/testMetadata";
import TimePerception from "@/views/TimePerception";

export const metadata = testMetadata("time-perception");

export default function Page() {
  return (
    <TestPage slug="time-perception">
      <TimePerception />
    </TestPage>
  );
}
