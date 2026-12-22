import { useState } from "react";
import { Share, Smartphone, SquarePlus } from "lucide-react";
import { Drawer, DrawerContent, DrawerDescription, DrawerTitle } from "@/components/ui/drawer";
import { useInstall } from "@/hooks/useInstall";

/** "Add to home screen" button. Renders nothing where the site cannot be installed or already is. */
export default function InstallApp({ className }: { className?: string }) {
  const { way, install } = useInstall();
  const [open, setOpen] = useState(false);
  if (!way) return null;
  return (
    <>
      <button type="button" onClick={() => (way === "prompt" ? install() : setOpen(true))} className={className}>
        <Smartphone size={15} aria-hidden /> Add to home screen
      </button>
      <Drawer open={open} onOpenChange={setOpen} shouldScaleBackground={false}>
        <DrawerContent className="border-white/10 bg-royal text-ivory">
          <div className="px-6 pb-[calc(2rem+env(safe-area-inset-bottom))] pt-5">
            <DrawerTitle className="font-display text-2xl font-normal text-ivory">Add to your home screen</DrawerTitle>
            <DrawerDescription className="mt-2 text-[15px] text-white/70">
              Open Ijebu-Igbo Heritage like an app, even with a poor connection.
            </DrawerDescription>
            <ol className="mt-5 space-y-4 text-[15px]">
              <li className="flex gap-4">
                <Share size={20} className="mt-0.5 shrink-0 text-gold-light" aria-hidden />
                <span>Tap Share in your browser. On newer iPhones it is behind the three dots.</span>
              </li>
              <li className="flex gap-4">
                <SquarePlus size={20} className="mt-0.5 shrink-0 text-gold-light" aria-hidden />
                <span>Choose “Add to Home Screen”, then tap Add.</span>
              </li>
            </ol>
            <p className="mt-5 text-sm text-white/55">Came here from WhatsApp or Facebook? Open the page in Safari first.</p>
          </div>
        </DrawerContent>
      </Drawer>
    </>
  );
}
