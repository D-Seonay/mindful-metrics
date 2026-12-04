import { TestPage } from "@/components/TestPage";
import { testMetadata } from "@/lib/testMetadata";
import ColorMemory from "@/views/ColorMemory";

export const metadata = testMetadata("color-memory");

export default function Page() {
  return (
    <TestPage slug="color-memory">
      <ColorMemory />
    </TestPage>
  );
}
