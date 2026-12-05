import { describe, expect, it } from "vitest"
import { formatPrice } from "./format"

// Intl uses a non-breaking space between number and currency,
// so normalise whitespace before comparing.
const normalise = (text: string) => text.replace(/\s/g, " ")

describe("formatPrice", () => {
  it("formats a price as Norwegian kroner", () => {
    expect(normalise(formatPrice(1500))).toBe("1 500 kr")
  })

  it("rounds to whole kroner", () => {
    expect(normalise(formatPrice(999.6))).toBe("1 000 kr")
  })
})
