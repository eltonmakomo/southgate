import { z } from "zod";

export const genderChoices = ["Male", "Female"] as const;
export const boardingChoices = ["Day Scholar", "Boarding"] as const;

export const applicationChoicesSchema = z.object({
  gender: z.enum(genderChoices, { errorMap: () => ({ message: "Please select Male or Female" }) }),
  boardingOption: z.enum(boardingChoices, { errorMap: () => ({ message: "Please select Day Scholar or Boarding" }) }),
});