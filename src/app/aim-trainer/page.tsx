import { TestPage } from "@/components/TestPage";
import { testMetadata } from "@/lib/testMetadata";
import AimTrainer from "@/views/AimTrainer";

export const metadata = testMetadata("aim-trainer");

export default function Page() {
  return (
    <TestPage slug="aim-trainer">
      <AimTrainer />
    </TestPage>
  );
}
