import { TestPage } from "@/components/TestPage";
import { testMetadata } from "@/lib/testMetadata";
import ColorSensitivityTest from "@/views/ColorSensitivityTest";

export const metadata = testMetadata("color-vision");

export default function Page() {
  return (
    <TestPage slug="color-vision">
      <ColorSensitivityTest />
    </TestPage>
  );
}
