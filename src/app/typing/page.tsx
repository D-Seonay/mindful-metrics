import { TestPage } from "@/components/TestPage";
import { testMetadata } from "@/lib/testMetadata";
import TypingTest from "@/views/TypingTest";

export const metadata = testMetadata("typing");

export default function Page() {
  return (
    <TestPage slug="typing">
      <TypingTest />
    </TestPage>
  );
}
