import { TestPage } from "@/components/TestPage";
import { testMetadata } from "@/lib/testMetadata";
import CircleMemory from "@/views/CircleMemory";

export const metadata = testMetadata("circle-memory");

export default function Page() {
  return (
    <TestPage slug="circle-memory">
      <CircleMemory />
    </TestPage>
  );
}
