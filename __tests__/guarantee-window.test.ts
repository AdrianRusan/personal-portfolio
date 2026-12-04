/**
 * @jest-environment node
 */
import fs from "node:fs";
import path from "node:path";
import { faqs, SECURITY_GUARANTEE_DAYS } from "@/data";
import { roDeliverySprint, roRetainer, roServicesFaq } from "@/data/ro-services";

// The security guarantee is time-limited on every surface that states it (EN + RO).
const src = (f: string) => fs.readFileSync(path.join(process.cwd(), f), "utf8");

describe("security guarantee window", () => {
  it("is 90 days of handoff", () => {
    expect(SECURITY_GUARANTEE_DAYS).toBe(90);
  });

  it("names the window in every EN statement", () => {
    expect(faqs.filter((f) => /fix it free/.test(f.answer)).map((f) => f.answer)).toEqual([
      expect.stringMatching(/within 90 days of handoff/),
    ]);
    expect(src("components/services/DeliverySprint.tsx")).toMatch(
      /within \$\{SECURITY_GUARANTEE_DAYS\} days of handoff, an in-scope vulnerability/,
    );
    expect(src("components/services/Retainer.tsx")).toMatch(
      /for \$\{SECURITY_GUARANTEE_DAYS\} days from that PR's handoff/,
    );
  });

  it("names the window in every RO statement", () => {
    const ro = [
      ...roDeliverySprint.guarantees.map((g) => g.body).filter((b) => /repar gratuit/.test(b)),
      roRetainer.securityNote,
      ...roServicesFaq.items.map((i) => i.answer).filter((a) => /se repară gratuit/.test(a)),
    ];
    expect(ro).toHaveLength(3);
    for (const s of ro) expect(s).toMatch(/90 de zile de la predare/);
  });
});
