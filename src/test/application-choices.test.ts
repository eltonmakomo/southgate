import { describe, expect, it } from "vitest";
import { applicationChoicesSchema } from "@/lib/application-choices";

describe("Required application choices", () => {
  it("accepts only Male or Female as gender and requires a choice", () => {
    for (const gender of ["Male", "Female"]) {
      expect(applicationChoicesSchema.safeParse({ gender, boardingOption: "Boarding" }).success).toBe(true);
    }
    for (const gender of ["", undefined, "Other"]) {
      expect(applicationChoicesSchema.safeParse({ gender, boardingOption: "Boarding" }).success).toBe(false);
    }
  });

  it("accepts only Day Scholar or Boarding and requires a choice", () => {
    for (const boardingOption of ["Day Scholar", "Boarding"]) {
      expect(applicationChoicesSchema.safeParse({ gender: "Female", boardingOption }).success).toBe(true);
    }
    for (const boardingOption of ["", undefined, "Not sure yet"]) {
      expect(applicationChoicesSchema.safeParse({ gender: "Female", boardingOption }).success).toBe(false);
    }
  });
});