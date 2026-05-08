import type { Contact } from "@/lib/data";

/** 演示：将 mock 中带 * 的脱敏串展开为「完整形态」便于体验，非真实工商数据 */
export function revealedContactValue(contact: Contact): string {
  const v = contact.value;
  if (!v.includes("*")) return v;
  if (contact.type === "email") {
    return v.replace(/^(\*+)/, "contact");
  }
  if (contact.type === "phone") {
    return v.replace(/\*+/g, (stars) =>
      "86420973".repeat(Math.ceil(stars.length / 8)).slice(0, stars.length)
    );
  }
  return v.replace(/\*+/g, "—");
}
