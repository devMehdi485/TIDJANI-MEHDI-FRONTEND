import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Inscription - 2ie Web App",
  description: "Page d'inscription",
};

export default function InscriptionLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return <>{children}</>;
}
