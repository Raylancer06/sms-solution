import { NextRequest, NextResponse } from "next/server";

const TARGET_EMAIL = "Priyadarshi2287@gmail.com";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const formType = body.formType === "career" ? "Candidate Job Application" : "Manpower / Security Enquiry";

    const subject =
      body.formType === "career"
        ? `New Job Application: ${body.role || "Candidate"} — ${body.fullName || "Applicant"}`
        : `New Requirement Enquiry: ${body.service || "Service"} — ${body.name || "Client"}`;

    const web3Key = process.env.WEB3FORMS_ACCESS_KEY;

    if (web3Key) {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          access_key: web3Key,
          subject,
          from_name: "Skilled Manpower and Security Solution Website",
          form_type: formType,
          ...body,
        }),
      });
      const data = await res.json();
      return NextResponse.json({ ok: Boolean(data.success), provider: "web3forms" });
    }

    // Fallback: FormSubmit AJAX endpoint (sends directly to Priyadarshi2287@gmail.com)
    const fsRes = await fetch(`https://formsubmit.co/ajax/${TARGET_EMAIL}`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify({
        _subject: subject,
        _template: "table",
        _captcha: "false",
        Form_Type: formType,
        ...body,
      }),
    });

    const fsData = await fsRes.json().catch(() => ({}));
    return NextResponse.json({
      ok: fsRes.ok,
      provider: "formsubmit",
      message: fsData.message || "Submitted",
    });
  } catch (err) {
    console.error("Form submission error:", err);
    return NextResponse.json({ ok: false, error: "Submission failed" }, { status: 500 });
  }
}
