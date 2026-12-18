import { Suspense } from "react";
import { OverviewScreen } from "@/components/OverviewScreen";

// Екран читає ?month= з адреси, тому чекає браузера всередині Suspense.
export default function Home() {
  return <Suspense><OverviewScreen /></Suspense>;
}
