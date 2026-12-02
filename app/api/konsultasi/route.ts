import { KONSULTASI_SCRIPT_URL } from "@/lib/forms/env";
import { handleFormSubmission } from "@/lib/forms/handler";
import { RULES_KONSULTASI } from "@/lib/forms/konsultasi";

export async function POST(request: Request) {
  return handleFormSubmission(request, { label: "konsultasi", scriptUrl: KONSULTASI_SCRIPT_URL, rules: RULES_KONSULTASI });
}
