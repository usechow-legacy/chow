import { Suspense } from "react";
import JoinProject from "./components/join-project";

export default function Page() {
  return (
    <Suspense>
      <JoinProject />
    </Suspense>
  );
}
