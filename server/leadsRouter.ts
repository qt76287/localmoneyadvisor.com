/**
 * leadsRouter — tRPC procedures for lead form submissions
 * Submits to HubSpot Forms API (no auth token required for form submissions)
 * HubSpot Portal ID: 145421203
 */
import { z } from "zod";
import { publicProcedure, router } from "./_core/trpc";

const HUBSPOT_PORTAL_ID = "145421203";
const ADVISER_FORM_GUID = "143e6907-2a96-4019-b54a-2941f7cb2874";
const HUBSPOT_FORMS_URL = `https://api.hsforms.com/submissions/v3/integration/submit/${HUBSPOT_PORTAL_ID}/${ADVISER_FORM_GUID}`;

// ─── Input schema ─────────────────────────────────────────────────────────────
const adviserReviewInput = z.object({
  // Step 1 — concerns (stored as semicolon-separated string for HubSpot checkbox field)
  financialConcerns: z.array(z.string()),

  // Step 2 — dynamic qualification (optional — only shown based on concern selection)
  pensionValueBand: z.string().optional(),
  savingsInvestmentBand: z.string().optional(),
  estateValueBand: z.string().optional(),

  // Step 3 — personal situation
  homeowner: z.string().optional(),
  ageBand: z.string().optional(),
  employmentStatus: z.string().optional(),

  // Step 4 — contact details
  firstName: z.string().min(1),
  lastName: z.string().min(1),
  phone: z.string().min(10),
  email: z.string().email(),
  postcode: z.string().min(2),
  contactPreference: z.string().optional(),

  // Computed by client
  leadGrade: z.enum(["A", "B", "C"]),
});

// ─── HubSpot field builder ────────────────────────────────────────────────────
function buildHubSpotFields(input: z.infer<typeof adviserReviewInput>) {
  const fields: { name: string; value: string }[] = [
    // Standard contact fields
    { name: "firstname", value: input.firstName },
    { name: "lastname", value: input.lastName },
    { name: "email", value: input.email },
    { name: "phone", value: input.phone },
    { name: "zip", value: input.postcode },

    // Custom LMA Financial Adviser fields
    // HubSpot checkbox fields use semicolons to separate multiple values
    { name: "form_lma_fa_financial_concerns", value: input.financialConcerns.join(";") },

    // Hidden / computed fields
    { name: "lead_grade", value: input.leadGrade },
    { name: "leadset", value: "lma_financial_health_check" },
    { name: "funnel_source", value: "LMA Lander - Financial Adviser" },
    { name: "lead_type", value: "Financial Advice" },
  ];

  // Optional qualification fields — only include if provided
  if (input.pensionValueBand) {
    fields.push({ name: "form_lma_fa_pension_value_band", value: input.pensionValueBand });
  }
  if (input.savingsInvestmentBand) {
    fields.push({ name: "form_lma_fa_savings_investment_band", value: input.savingsInvestmentBand });
  }
  if (input.estateValueBand) {
    fields.push({ name: "form_lma_fa_estate_value_band", value: input.estateValueBand });
  }
  if (input.homeowner) {
    fields.push({ name: "form_lma_fa_is_homeowner", value: input.homeowner });
  }
  if (input.ageBand) {
    fields.push({ name: "form_lma_fa_age_band", value: input.ageBand });
  }
  if (input.employmentStatus) {
    fields.push({ name: "form_lma_fa_employment_status", value: input.employmentStatus });
  }

  return fields;
}

// ─── Router ───────────────────────────────────────────────────────────────────
export const leadsRouter = router({
  submitAdviserReview: publicProcedure
    .input(adviserReviewInput)
    .mutation(async ({ input }) => {
      const fields = buildHubSpotFields(input);

      const payload = {
        fields,
        context: {
          pageUri: "https://localmoneyadvisor.co.uk/free-adviser-review",
          pageName: "LMA Financial Adviser Review",
        },
        legalConsentOptions: {
          consent: {
            consentToProcess: true,
            text: "I agree to be contacted regarding my enquiry and understand that Local Money Advisor may introduce me to a regulated financial adviser.",
            communications: [
              {
                value: true,
                subscriptionTypeId: 999,
                text: "I agree to receive marketing communications.",
              },
            ],
          },
        },
      };

      const response = await fetch(HUBSPOT_FORMS_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        const errorText = await response.text();
        console.error("[HubSpot] Submission failed:", response.status, errorText);
        throw new Error(`HubSpot submission failed: ${response.status}`);
      }

      const result = await response.json() as { inlineMessage?: string; status?: string };
      console.log("[HubSpot] Submission success:", result);

      return { success: true, message: result.inlineMessage ?? "Submission received" };
    }),
});
