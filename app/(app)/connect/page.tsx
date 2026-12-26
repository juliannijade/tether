import { Suspense } from "react";
import Tabs from "@/components/Tabs";
import Circles from "@/components/screens/Circles";
import Match from "@/components/screens/Match";

// Connect: circles and match
export default function Connect() {
  return (
    <Suspense>
      <Tabs
        label="Connect"
        tabs={[
          { id: "circles", label: "Circles", content: <Circles /> },
          { id: "match", label: "Match", content: <Match /> },
        ]}
      />
    </Suspense>
  );
}
