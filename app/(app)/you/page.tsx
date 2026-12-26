import { Suspense } from "react";
import Tabs from "@/components/Tabs";
import Profile from "@/components/screens/Profile";
import Score from "@/components/screens/Score";
import Journey from "@/components/screens/Journey";
import Settings from "@/components/screens/Settings";

// You: profile, score, journey and settings
export default function You() {
  return (
    <Suspense>
      <Tabs
        label="You"
        tabs={[
          { id: "profile", label: "Profile", content: <Profile /> },
          { id: "score", label: "Score", content: <Score /> },
          { id: "journey", label: "Journey", content: <Journey /> },
          { id: "settings", label: "Settings", content: <Settings /> },
        ]}
      />
    </Suspense>
  );
}
