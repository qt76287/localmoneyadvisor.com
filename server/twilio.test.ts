/**
 * Twilio Verify credentials validation test.
 * Verifies that the TWILIO_ACCOUNT_SID, TWILIO_AUTH_TOKEN, and
 * TWILIO_VERIFY_SERVICE_SID environment variables are correctly set
 * by fetching the Verify Service details from the Twilio API.
 */
import { describe, expect, it } from "vitest";
import "dotenv/config";

describe("Twilio credentials", () => {
  it("should have all required Twilio env vars set", () => {
    expect(process.env.TWILIO_ACCOUNT_SID).toBeTruthy();
    expect(process.env.TWILIO_AUTH_TOKEN).toBeTruthy();
    expect(process.env.TWILIO_VERIFY_SERVICE_SID).toBeTruthy();
  });

  it("should be able to fetch the Twilio Verify Service using the credentials", async () => {
    const accountSid = process.env.TWILIO_ACCOUNT_SID!;
    const authToken = process.env.TWILIO_AUTH_TOKEN!;
    const serviceSid = process.env.TWILIO_VERIFY_SERVICE_SID!;

    const url = `https://verify.twilio.com/v2/Services/${serviceSid}`;
    const credentials = Buffer.from(`${accountSid}:${authToken}`).toString("base64");

    const response = await fetch(url, {
      headers: {
        Authorization: `Basic ${credentials}`,
      },
    });

    // A 200 means the credentials and service SID are valid
    // A 401 means the credentials are invalid
    // A 404 means the service SID is wrong
    expect(response.status).toBe(200);
    const data = (await response.json()) as { sid: string; friendly_name: string };
    expect(data.sid).toBe(serviceSid);
  }, 15000);
});
