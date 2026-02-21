import Navbar from "@/components/Navbar";
import Fooder from "@/components/fooder";

export default function MainLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <>
      <Navbar />
      {children}
      <Fooder />
    </>
  );
}
