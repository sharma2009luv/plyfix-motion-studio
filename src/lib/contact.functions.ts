import { createServerFn } from "@tanstack/react-start";
import { contactSchema } from "./contact-schema";

/** Stores a contact query, then emails the project's owner about it. */
export const submitContact = createServerFn({ method: "POST" })
  .inputValidator((d) => contactSchema.parse(d))
  .handler(async ({ data }) => {
    const { name, phone, email, service, message, sourcePage, trap } = data;
    const id = crypto.randomUUID();
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { error } = await supabaseAdmin.from("contact_submissions").insert({
      id,
      name,
      phone,
      email: email || null,
      service: service || null,
      message,
      source_page: sourcePage || null,
    });
    if (error) {
      console.error("contact submission not stored", error.message);
      return { ok: false as const };
    }
    if (trap) return { ok: true as const }; // a bot: stored, not emailed
    const { notifyOwner } = await import("@lovable.dev/email-js");
    await notifyOwner(
      {
        subject: "New PLYFIX website query",
        text: `Name: ${name}\nPhone: ${phone}\nEmail: ${email || "-"}\nService: ${service || "-"}\nPage: ${sourcePage || "-"}\n\n${message}`,
        ...(email ? { replyTo: email } : {}),
      },
      { apiKey: process.env["LOVABLE_API_KEY"], idempotencyKey: `contact-${id}` },
    );
    return { ok: true as const };
  });
