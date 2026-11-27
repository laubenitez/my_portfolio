import { NextResponse } from "next/server";
import nodemailer from "nodemailer";

export async function POST(req: Request) {
  try {
    const { name, email, subject, message } = await req.json();

    if (!name || !email || !message) {
      return NextResponse.json(
        { error: "Por favor completa nombre, correo y mensaje." },
        { status: 400 }
      );
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return NextResponse.json(
        { error: "El correo electrónico no es válido." },
        { status: 400 }
      );
    }

    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
      },
    });

    const escapeHtml = (str: string) =>
      str
        .replace(/&/g, "&")
        .replace(/</g, "<")
        .replace(/>/g, ">")
        .replace(/"/g, '"')

    const safeName = escapeHtml(name.trim());
    const safeEmail = escapeHtml(email.trim());
    const safeSubject = escapeHtml(
      subject?.trim() || "Nuevo mensaje desde tu portafolio"
    );
    const safeMessage = escapeHtml(message.trim()).replace(/\n/g, "<br/>");

    await transporter.sendMail({
      from: `"Portafolio Laura Benítez" <${process.env.EMAIL_USER}>`,
      to: process.env.EMAIL_TO || process.env.EMAIL_USER,
      replyTo: email.trim(),
      subject: `Desde Portafolio Web: ${safeSubject}`,
      html: `
        <div style="background-color:#FDF0F6; padding:32px 16px; font-family:'Segoe UI', Arial, sans-serif; color:#25283A;">
          <div style="max-width:560px; margin:0 auto; background:#FFFFFF; border-radius:24px; border:1px solid #F7D7E5; overflow:hidden; box-shadow:0 12px 30px rgba(233,75,145,0.12);">
            
            <div style="background:linear-gradient(135deg, #F47CB2 0%, #E94B91 100%); padding:28px 32px; text-align:center;">
              <p style="margin:0; font-size:11px; letter-spacing:2px; text-transform:uppercase; color:#FFE6F0; font-weight:700;">
                Nuevo mensaje de contacto
              </p>
              <h1 style="margin:8px 0 0; font-size:24px; color:#FFFFFF; font-weight:700;">
                ¡Hola, Laura! Tienes un mensaje ✨
              </h1>
            </div>

            <div style="padding:28px 32px;">
              <div style="background:#FFF8FB; border:1px solid #FADCE6; border-radius:16px; padding:16px 20px; margin-bottom:20px;">
                <p style="margin:0 0 8px; font-size:13px; color:#77717A;">
                  <strong style="color:#E94B91;">De:</strong> ${safeName}
                </p>
                <p style="margin:0 0 8px; font-size:13px; color:#77717A;">
                  <strong style="color:#E94B91;">Correo:</strong>
                  <a href="mailto:${safeEmail}" style="color:#25283A; text-decoration:none; font-weight:600;">${safeEmail}</a>
                </p>
                <p style="margin:0; font-size:13px; color:#77717A;">
                  <strong style="color:#E94B91;">Asunto:</strong> ${safeSubject}
                </p>
              </div>

              <p style="margin:0 0 8px; font-size:12px; text-transform:uppercase; letter-spacing:1.2px; color:#E94B91; font-weight:700;">
                Mensaje
              </p>
              <div style="background:#FFFEFB; border-left:4px solid #E94B91; padding:14px 18px; border-radius:0 12px 12px 0; font-size:14px; line-height:1.65; color:#25283A;">
                ${safeMessage}
              </div>

              <div style="margin-top:26px; text-align:center;">
                <a href="mailto:${safeEmail}?subject=Re: ${encodeURIComponent(subject?.trim() || "Contacto desde portafolio")}"
                   style="display:inline-block; background:#E94B91; color:#FFFFFF; text-decoration:none; font-size:13px; font-weight:600; padding:12px 24px; border-radius:999px;">
                  Responder a ${safeName}
                </a>
              </div>
            </div>

            <div style="background:#FFF5F9; padding:14px 24px; text-align:center; border-top:1px solid #FADCE6;">
              <p style="margin:0; font-size:11px; color:#9B5977;">
                Enviado desde tu portafolio web · Laura Benítez
              </p>
            </div>
          </div>
        </div>
      `,
    });

    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("Error enviando correo:", error);
    return NextResponse.json(
      { error: "No se pudo enviar el mensaje. Intenta nuevamente." },
      { status: 500 }
    );
  }
}