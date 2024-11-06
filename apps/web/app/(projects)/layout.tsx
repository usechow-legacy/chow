import Banner from "@/components/ui/banner";
import { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Projects | Chow",
};

export default function Layout({ children }: { children: Readonly<React.ReactNode> }) {
  return (
    <div className="flex-1 flex flex-col h-full">
      {/* <Banner> */}
      {/*   <p> */}
      {/*     Read our{" "} */}
      {/*     <Link className="underline" href="https://docs.usechow.com/docs/getting-started/quickstart" target="_blank"> */}
      {/*       Getting Started */}
      {/*     </Link>{" "} */}
      {/*     guide! */}
      {/*   </p> */}
      {/* </Banner> */}
      {children}
    </div>
  );
}
