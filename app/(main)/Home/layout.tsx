import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Accueil - 2ie Web App",
  description: "Page d'accueil",
};

export default function HomeLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return <>{children}</>;
}
