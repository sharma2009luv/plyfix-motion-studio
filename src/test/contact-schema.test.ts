import { describe, expect, it } from "vitest";
import { contactSchema } from "@/lib/contact-schema";

const base = { name: "Asha", phone: "8979542600", email: "", service: "Plumbing", message: "Kitchen tap is leaking", sourcePage: "/contact", trap: "" };

describe("contact query rules", () => {
  it("accepts a name, a 10-digit mobile number and a message, with email optional", () => {
    expect(contactSchema.safeParse(base).success).toBe(true);
  });
  it("accepts a number typed with +91 and spaces and stores the 10 digits", () => {
    expect(contactSchema.parse({ ...base, phone: "+91 89795 42600" }).phone).toBe("8979542600");
  });
  it("rejects a phone number that is not a 10-digit mobile", () => {
    expect(contactSchema.safeParse({ ...base, phone: "12345" }).success).toBe(false);
  });
  it("rejects a query with no message", () => {
    expect(contactSchema.safeParse({ ...base, message: "" }).success).toBe(false);
  });
  it("rejects a wrong email address", () => {
    expect(contactSchema.safeParse({ ...base, email: "asha@" }).success).toBe(false);
  });
});
