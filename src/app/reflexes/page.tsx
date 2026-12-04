import { TestPage } from "@/components/TestPage";
import { testMetadata } from "@/lib/testMetadata";
import ReflexTest from "@/views/ReflexTest";

export const metadata = testMetadata("reflexes");

export default function Page() {
  return (
    <TestPage slug="reflexes">
      <ReflexTest />
    </TestPage>
  );
}
