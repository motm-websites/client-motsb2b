import { Router, type IRouter } from "express";
import { z } from "zod";
import { sendContactEmail } from "../lib/resend";
import { logger } from "../lib/logger";

const router: IRouter = Router();

const contactSchema = z.object({
  name: z.string().trim().min(1, "Name is required").max(200),
  email: z.string().trim().email("A valid email is required").max(320),
  phone: z.string().trim().min(1, "Phone number is required").max(50),
  company: z.string().trim().max(200).optional(),
  message: z.string().trim().max(5000).optional(),
});

router.post("/contact", async (req, res) => {
  const parsed = contactSchema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({
      ok: false,
      error: "Invalid submission.",
      issues: parsed.error.issues.map((issue) => ({
        path: issue.path.join("."),
        message: issue.message,
      })),
    });
    return;
  }

  try {
    await sendContactEmail(parsed.data);
    res.status(200).json({ ok: true });
  } catch (err) {
    // Log only the error message — never the request body or API key.
    logger.error(
      { err: err instanceof Error ? err.message : "Unknown error" },
      "Failed to send contact email",
    );
    res.status(502).json({
      ok: false,
      error: "Failed to send the enquiry email. Please try again shortly.",
    });
  }
});

export default router;
