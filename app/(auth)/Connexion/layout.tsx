import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Connexion - 2ie Web App",
  description: "Page de connexion",
};

export default function ConnexionLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return <>{children}</>;
}
