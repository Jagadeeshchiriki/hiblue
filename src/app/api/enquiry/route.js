export async function POST(request) {
  const data = await request.formData().catch(() => null);
  const read = (key) => {
    const value = data?.get(key);
    return typeof value === "string" ? value.trim() : "";
  };
  const name = read("name");
  const email = read("email");
  const phone = read("phone");
  const message = read("message");
  if (!name || !message || (phone && !/^\d{10}$/.test(phone)) ||
      !/^[^\s@,;<>]+@[^\s@,;<>]+\.[^\s@,;<>]+$/.test(email)) {
    return new Response(null, { status: 400 });
  }

  const { RESEND_API_KEY, ENQUIRY_FROM } = process.env;
  if (!RESEND_API_KEY || !ENQUIRY_FROM) {
    return new Response(null, { status: 503 });
  }

  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${RESEND_API_KEY}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from: ENQUIRY_FROM,
      to: ["hibluemodular@gmail.com"],
      reply_to: email,
      subject: "HiBlue website project enquiry",
      text: [
        `Name: ${name}`,
        `Email: ${email}`,
        `Phone: ${phone}`,
        `Project type: ${read("projectType")}`,
        "",
        message,
      ].join("\n"),
    }),
  }).catch(() => null);

  return new Response(null, { status: response?.ok ? 204 : 502 });
}
