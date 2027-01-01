import measured from "./availability.json";

/** Counting stops here; this value means "at least this many". */
export const AVAILABILITY_CAP = 50;

type Counts = Record<string, Record<string, number>>;
type Measured = { measuredOn: string; packages: Record<string, { counts: Counts; banking?: Counts }> };

/**
 * How many different questions each checkpoint gives at each difficulty ("Any" when the
 * chapter has no difficulty filter). `banking` holds only values that differ for banking exams.
 * Undefined means never measured, so the screen must not restrict anything.
 */
export function packageAvailability(packageId: string) {
  return (measured as Measured).packages[packageId];
}
export const availabilityMeasuredOn = (measured as Measured).measuredOn;
