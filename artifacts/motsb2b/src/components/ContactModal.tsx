import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { ContactForm } from "@/components/ContactForm";

interface ContactModalProps {
  isOpen: boolean;
  onOpenChange: (open: boolean) => void;
  source?: string | null;
  issue?: string | null;
}

/**
 * The contact/inquiry popup — same ContactForm used on the /contact page,
 * inside the site's standard Dialog primitive (Radix under the hood), which
 * already provides the close (X) button, outside-click / Escape dismissal,
 * and the open/close animation.
 */
export function ContactModal({ isOpen, onOpenChange, source = null, issue = null }: ContactModalProps) {
  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-2xl">
        <DialogHeader>
          <DialogTitle className="heading-3">Get your B2B growth plan.</DialogTitle>
          <DialogDescription>
            Tell us about your business, your market, and where your pipeline is stalling — we will be direct about whether and how we can help.
          </DialogDescription>
        </DialogHeader>
        <ContactForm source={source} issue={issue} />
      </DialogContent>
    </Dialog>
  );
}
