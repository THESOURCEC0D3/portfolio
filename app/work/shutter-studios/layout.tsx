import MotionProvider from "@/app/components/motion/MotionProvider";
import ShutterNavigation from "./components/ShutterNavigation";

export const metadata = {
  title:
    "Shutter Studios — Photographing Nigerian Weddings, Portraits, and Brands",
  description:
    "A Port Harcourt photography studio specializing in weddings, portraits, and commercial work across Nigeria.",
};

export default function ShutterStudiosLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      {/* Scroll reveals start hidden and need JS to play; without JS, show
          everything immediately */}
      <noscript>
        <style>
          {`[data-reveal]{opacity:1!important;transform:none!important}`}
        </style>
      </noscript>
      <MotionProvider>
        <ShutterNavigation />
        {children}
      </MotionProvider>
    </>
  );
}
