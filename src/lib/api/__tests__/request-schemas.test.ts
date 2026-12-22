import { describe, it, expect } from "vitest";
import {
  EMPTY_TRANSCRIPT_MESSAGE,
  summarizeRequestSchema,
} from "../request-schemas";

describe("summarizeRequestSchema", () => {
  it("rejects an empty transcript", () => {
    const result = summarizeRequestSchema.safeParse({ transcript: "" });
    expect(result.success).toBe(false);
    if (!result.success) {
      expect(result.error.issues[0]?.message).toBe(EMPTY_TRANSCRIPT_MESSAGE);
    }
  });

  it("rejects a whitespace-only transcript", () => {
    const result = summarizeRequestSchema.safeParse({ transcript: "   \n  " });
    expect(result.success).toBe(false);
    if (!result.success) {
      expect(result.error.issues[0]?.message).toBe(EMPTY_TRANSCRIPT_MESSAGE);
    }
  });

  it("trims a valid transcript", () => {
    const result = summarizeRequestSchema.safeParse({
      transcript: "  Аня подготовит макет.  ",
    });
    expect(result.success).toBe(true);
    if (result.success) {
      expect(result.data.transcript).toBe("Аня подготовит макет.");
    }
  });
});
