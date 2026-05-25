import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);

export async function POST(req: Request) {
  try {

    const body = await req.json();

    const { name, email, company, country, message } = body;

    // EMAIL TO CUSTOMER
    await resend.emails.send({
      from: "Enabler-S <onboarding@resend.dev>",
      to: email,
      subject: "Consultation Request Received",
      html: `
        <div style="font-family: Arial; padding: 20px;">
          <h1>Welcome to Enabler-S</h1>

          <p>Hello ${name},</p>

          <p>
            Thank you for contacting the Enabler-S ecosystem.
            Our strategic execution team has received your consultation request.
          </p>

          <p>
            We will contact you shortly regarding your global business requirements.
          </p>

          <br/>

          <p>— Enabler-S Ecosystem</p>
        </div>
      `,
    });

    // EMAIL TO ADMIN
    await resend.emails.send({
      from: "Enabler-S <onboarding@resend.dev>",
      to: "majeedansari1206@gmail.com",
      subject: "New Consultation Request",
      html: `
        <h2>New Lead Received</h2>

        <p><strong>Name:</strong> ${name}</p>
        <p><strong>Email:</strong> ${email}</p>
        <p><strong>Company:</strong> ${company}</p>
        <p><strong>Country:</strong> ${country}</p>
        <p><strong>Message:</strong> ${message}</p>
      `,
    });

    return Response.json({
      success: true,
    });

  } catch (error) {

    return Response.json({
      success: false,
      error,
    });

  }
}