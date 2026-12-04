import { TestPage } from "@/components/TestPage";
import { testMetadata } from "@/lib/testMetadata";
import PeripheralVision from "@/views/PeripheralVision";

export const metadata = testMetadata("peripheral-vision");

export default function Page() {
  return (
    <TestPage slug="peripheral-vision">
      <PeripheralVision />
    </TestPage>
  );
}
