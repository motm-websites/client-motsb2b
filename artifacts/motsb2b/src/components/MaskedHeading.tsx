/**
 * MaskedHeading — word-by-word rise from clip mask on scroll entry.
 * Handles mixed JSX children: plain text is split into words; React elements
 * (e.g. gradient <span>s) animate as a single atomic unit.
 * Uses the shared site easing: cubic-bezier(0.16, 1, 0.3, 1).
 */
import { useRef, Children, type ReactNode, type CSSProperties } from "react";
import { motion, useInView } from "framer-motion";

type HeadingTag = "h1" | "h2" | "h3" | "h4";

interface Props {
  children: ReactNode;
  className?: string;
  style?: CSSProperties;
  as?: HeadingTag;
  /** Additional delay before first word animates (seconds) */
  delay?: number;
}

export function MaskedHeading({ children, className = "", style, as: Tag = "h2", delay = 0 }: Props) {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref as React.RefObject<Element>, { once: true, margin: "-80px" });

  type Segment = { kind: "word"; text: string } | { kind: "el"; content: ReactNode };
  const segments: Segment[] = [];

  Children.toArray(children).forEach((child) => {
    if (typeof child === "string") {
      child
        .split(/\s+/)
        .filter(Boolean)
        .forEach((word) => segments.push({ kind: "word", text: word }));
    } else {
      segments.push({ kind: "el", content: child });
    }
  });

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const El = Tag as any;

  return (
    <El ref={ref} className={className} style={style}>
      {segments.map((seg, i) => (
        <span
          key={i}
          className="inline-block overflow-hidden"
          style={{
            verticalAlign: "bottom",
            marginRight: i < segments.length - 1 ? "0.28em" : 0,
            // Extra bottom pad so descenders aren't clipped at rest
            paddingBottom: "0.1em",
            marginBottom: "-0.1em",
          }}
        >
          <motion.span
            className="inline-block"
            initial={{ y: "115%", opacity: 0 }}
            animate={isInView ? { y: "0%", opacity: 1 } : {}}
            transition={{
              duration: 0.72,
              delay: delay + i * 0.06,
              ease: [0.16, 1, 0.3, 1],
            }}
          >
            {seg.kind === "word" ? seg.text : seg.content}
          </motion.span>
        </span>
      ))}
    </El>
  );
}
