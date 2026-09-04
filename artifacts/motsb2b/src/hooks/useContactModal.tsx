import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from "react";
import { ContactModal } from "@/components/ContactModal";

interface OpenContactModalOptions {
  /** e.g. "strategy", "diagnosis" — mirrors the old ?source= query param. */
  source?: string;
  /** e.g. a diagnosis result slug — mirrors the old ?issue= query param. */
  issue?: string;
}

interface ContactModalContextValue {
  openContactModal: (options?: OpenContactModalOptions) => void;
  closeContactModal: () => void;
}

const ContactModalContext = createContext<ContactModalContextValue | null>(null);

/**
 * Mounts the single, shared contact modal instance and exposes
 * openContactModal()/closeContactModal() to the whole app via context, so
 * any CTA can open the popup without navigating to /contact or duplicating
 * the form.
 */
export function ContactModalProvider({ children }: { children: ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const [options, setOptions] = useState<OpenContactModalOptions>({});

  const openContactModal = useCallback((opts?: OpenContactModalOptions) => {
    setOptions(opts ?? {});
    setIsOpen(true);
  }, []);

  const closeContactModal = useCallback(() => setIsOpen(false), []);

  const value = useMemo(
    () => ({ openContactModal, closeContactModal }),
    [openContactModal, closeContactModal],
  );

  return (
    <ContactModalContext.Provider value={value}>
      {children}
      <ContactModal
        isOpen={isOpen}
        onOpenChange={setIsOpen}
        source={options.source}
        issue={options.issue}
      />
    </ContactModalContext.Provider>
  );
}

export function useContactModal() {
  const ctx = useContext(ContactModalContext);
  if (!ctx) {
    throw new Error("useContactModal must be used within a ContactModalProvider");
  }
  return ctx;
}
