import { Suspense } from "react";
import { TransactionsScreen } from "@/components/TransactionsScreen";

export default function TransactionsRoute() {
  return <Suspense><TransactionsScreen /></Suspense>;
}
