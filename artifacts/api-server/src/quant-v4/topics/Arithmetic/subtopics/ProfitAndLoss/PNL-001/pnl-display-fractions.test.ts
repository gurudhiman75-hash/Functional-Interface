import assert from "node:assert/strict";
import test from "node:test";
import { beautifyRepeatingDecimals } from "./pnl-display-fractions";

test("repeating decimals render as mixed fractions", () => {
  assert.equal(beautifyRepeatingDecimals("33.333333%"), "$33\\frac{1}{3}\\%$");
  assert.equal(beautifyRepeatingDecimals("16.666667% profit"), "$16\\frac{2}{3}\\%$ profit");
  assert.equal(
    beautifyRepeatingDecimals("$$\\frac{25}{75}\\times100=33.333333\\%$$"),
    "$$\\frac{25}{75}\\times100=33\\frac{1}{3}\\%$$",
  );
});

test("non-repeating or short decimals are untouched", () => {
  for (const s of ["12.5%", "94.999%", "1920.0225", "56.25%", "10.2703%"]) {
    assert.equal(beautifyRepeatingDecimals(s), s);
  }
});
