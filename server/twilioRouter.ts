import twilio from "twilio";
import { z } from "zod";
import { ENV } from "./_core/env";
import { publicProcedure, router } from "./_core/trpc";

function getClient() {
  return twilio(ENV.twilioAccountSid, ENV.twilioAuthToken);
}

// Normalise a UK phone number to E.164 format (+44...)
function normaliseUkPhone(raw: string): string {
  const digits = raw.replace(/\D/g, "");
  if (digits.startsWith("44")) return `+${digits}`;
  if (digits.startsWith("0")) return `+44${digits.slice(1)}`;
  return `+${digits}`;
}

export const twilioRouter = router({
  sendOtp: publicProcedure
    .input(z.object({ phone: z.string().min(10) }))
    .mutation(async ({ input }) => {
      if (!ENV.twilioVerifyServiceSid) {
        throw new Error("Twilio Verify Service SID not configured");
      }
      const to = normaliseUkPhone(input.phone);
      try {
        const verification = await getClient()
          .verify.v2.services(ENV.twilioVerifyServiceSid)
          .verifications.create({ to, channel: "sms" });
        return { success: true, status: verification.status };
      } catch (err: unknown) {
        const msg = err instanceof Error ? err.message : "Failed to send OTP";
        throw new Error(msg);
      }
    }),

  verifyOtp: publicProcedure
    .input(z.object({ phone: z.string().min(10), code: z.string().length(6) }))
    .mutation(async ({ input }) => {
      if (!ENV.twilioVerifyServiceSid) {
        throw new Error("Twilio Verify Service SID not configured");
      }
      const to = normaliseUkPhone(input.phone);
      try {
        const check = await getClient()
          .verify.v2.services(ENV.twilioVerifyServiceSid)
          .verificationChecks.create({ to, code: input.code });
        if (check.status === "approved") {
          return { success: true, verified: true };
        }
        return { success: false, verified: false };
      } catch (err: unknown) {
        const msg = err instanceof Error ? err.message : "Failed to verify OTP";
        throw new Error(msg);
      }
    }),
});
