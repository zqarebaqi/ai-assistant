"use client";

import { useMutation } from "@tanstack/react-query";
import { generateAi } from "../api/aiClient";
import type { AiFormValues } from "../components/AiForm";

export function useGenerateAi() {
  return useMutation({
    mutationFn: (payload: AiFormValues) => generateAi(payload),
  });
}
