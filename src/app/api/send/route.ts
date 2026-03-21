import { EmailTemplate } from "@/components/email-template";
import { config } from "@/data/config";
import { Resend } from "resend";
import { z } from "zod";

const Email = z.object({
  fullName: z.string().min(2, "Full name is invalid!"),
  email: z.string().email({ message: "Email is invalid!" }),
  message: z.string().min(10, "Message is too short!"),
});

const getResendClient = () => {
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    return { error: "Missing RESEND_API_KEY. Set it in .env.local." } as const;
  }
  return { client: new Resend(apiKey) } as const;
};

const getMailConfig = () => {
  const from = process.env.RESEND_FROM_EMAIL || "Portfolio Contact <onboarding@resend.dev>";
  const to = process.env.CONTACT_EMAIL_TO || config.email;

  return { from, to };
};

export async function POST(req: Request) {
  try {
    const body = await req.json();

    const {
      success: zodSuccess,
      data: zodData,
      error: zodError,
    } = Email.safeParse(body);
    if (!zodSuccess) {
      return Response.json({ error: zodError.issues[0]?.message || "Invalid form input" }, { status: 400 });
    }

    const resendResult = getResendClient();
    if ("error" in resendResult) {
      return Response.json({ error: resendResult.error }, { status: 500 });
    }

    const { from, to } = getMailConfig();

    const { data: resendData, error: resendError } = await resendResult.client.emails.send({
      from,
      to: [to],
      subject: "Contact me from portfolio",
      react: EmailTemplate({
        fullName: zodData.fullName,
        email: zodData.email,
        message: zodData.message,
      }),
      replyTo: zodData.email,
    });

    if (resendError) {
      return Response.json(
        { error: resendError.message || "Resend failed to send email" },
        { status: 500 }
      );
    }

    return Response.json(resendData);
  } catch {
    return Response.json(
      { error: "Unexpected server error while sending email." },
      { status: 500 }
    );
  }
}
