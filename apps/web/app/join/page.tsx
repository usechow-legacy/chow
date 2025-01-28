import { Suspense } from "react";
import JoinProject from "./components/join-project";

export default function Page() {
  console.log("test");
  return (
    <Suspense>
      <JoinProject />
    </Suspense>
  );
}
