import type { Metadata } from "next";
import Profile from "@/views/Profile";

export const metadata: Metadata = {
  title: "My profile",
  robots: { index: false, follow: true },
};

export default function Page() {
  return <Profile />;
}
