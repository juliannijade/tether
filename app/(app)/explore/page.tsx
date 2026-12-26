import { Suspense } from "react";
import Tabs from "@/components/Tabs";
import Challenges from "@/components/screens/Challenges";
import Campus from "@/components/screens/Campus";

// Explore: challenges and campus events
export default function Explore() {
  return (
    <Suspense>
      <Tabs
        label="Explore"
        tabs={[
          { id: "challenges", label: "Challenges", content: <Challenges /> },
          { id: "campus", label: "Campus", content: <Campus /> },
        ]}
      />
    </Suspense>
  );
}
