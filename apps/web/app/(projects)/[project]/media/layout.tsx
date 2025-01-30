import MainLayout from "@/components/layout/main-layout";

type Props = {
  children: React.ReactNode;
};

export default async function Layout({ children }: Props) {
  return <MainLayout>{children}</MainLayout>;
}
