import { describe, expect, it } from "vitest";
import { SERVICES, SITE, telLink, whatsappLink } from "@/lib/site";

describe("Felix Creative Hub public details", () => {
  it("keeps the business name and Nairobi service area exact", () => {
    expect(SITE.name).toBe("Felix Creative Hub");
    expect(SITE.location).toBe("Nairobi, Kenya");
  });

  it("keeps the requested phone number for display and calls", () => {
    expect(SITE.phoneDisplay).toBe("0741 447740");
    expect(telLink()).toBe("tel:+254741447740");
  });

  it("uses the requested WhatsApp destination", () => {
    expect(SITE.whatsappUrl).toBe("https://wa.me/254741447740");
    expect(whatsappLink("Quote")).toBe("https://wa.me/254741447740?text=Quote");
  });

  it("lists every requested service", () => {
    expect(SERVICES.flatMap((service) => service.items)).toEqual([
      "Catalogues",
      "Flyers & brochures",
      "Letterheads & business cards",
      "Posters",
      "Receipt books",
      "Banner printing",
      "Logo design",
      "Branding",
      "Video editing",
      "Website development",
      "Digital marketing",
      "Online services",
    ]);
  });
});