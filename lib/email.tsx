import nodemailer from "nodemailer"

interface EmailConfig {
  host: string
  port: number
  secure: boolean
  auth: {
    user: string
    pass: string
  }
}

const emailConfig: EmailConfig = {
  host: process.env.EMAIL_SERVER_HOST || "smtp.gmail.com",
  port: Number.parseInt(process.env.EMAIL_SERVER_PORT || "587"),
  secure: false,
  auth: {
    user: process.env.EMAIL_SERVER_USER || "",
    pass: process.env.EMAIL_SERVER_PASSWORD || "",
  },
}

const transporter = nodemailer.createTransporter(emailConfig)

export interface EmailTemplate {
  to: string
  subject: string
  html: string
  text?: string
}

export async function sendEmail({ to, subject, html, text }: EmailTemplate): Promise<boolean> {
  try {
    if (!emailConfig.auth.user || !emailConfig.auth.pass) {
      console.warn("Email configuration not set up")
      return false
    }

    const info = await transporter.sendMail({
      from: process.env.EMAIL_FROM || emailConfig.auth.user,
      to,
      subject,
      html,
      text: text || html.replace(/<[^>]*>/g, ""), // Strip HTML for text version
    })

    console.log("Email sent:", info.messageId)
    return true
  } catch (error) {
    console.error("Email sending failed:", error)
    return false
  }
}

// Email Templates
export const emailTemplates = {
  ticketCreated: (clientName: string, ticketTitle: string, ticketId: string) => ({
    subject: "تم إنشاء طلبك بنجاح - منصة العملاء المحققين",
    html: `
      <!DOCTYPE html>
      <html dir="rtl" lang="ar">
      <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>تم إنشاء طلبك بنجاح</title>
        <style>
          body { font-family: 'Cairo', Arial, sans-serif; direction: rtl; text-align: right; }
          .container { max-width: 600px; margin: 0 auto; padding: 20px; }
          .header { background: #0891b2; color: white; padding: 20px; text-align: center; border-radius: 8px 8px 0 0; }
          .content { background: #f9fafb; padding: 30px; border-radius: 0 0 8px 8px; }
          .button { display: inline-block; background: #0891b2; color: white; padding: 12px 24px; text-decoration: none; border-radius: 6px; margin: 20px 0; }
          .footer { text-align: center; margin-top: 30px; color: #6b7280; font-size: 14px; }
        </style>
      </head>
      <body>
        <div class="container">
          <div class="header">
            <h1>منصة العملاء المحققين</h1>
          </div>
          <div class="content">
            <h2>مرحباً ${clientName}،</h2>
            <p>تم إنشاء طلبك بنجاح وسيتواصل معك فريقنا قريباً لتوضيح التفاصيل وتحديد السعر.</p>
            
            <h3>تفاصيل الطلب:</h3>
            <p><strong>عنوان الطلب:</strong> ${ticketTitle}</p>
            <p><strong>رقم الطلب:</strong> ${ticketId}</p>
            
            <p>يمكنك متابعة حالة طلبك من خلال لوحة التحكم:</p>
            <a href="${process.env.NEXT_PUBLIC_APP_URL}/dashboard/tickets/${ticketId}" class="button">
              عرض تفاصيل الطلب
            </a>
            
            <p>سيتواصل معك فريقنا خلال 24 ساعة لتوضيح التفاصيل وإرسال عينة مجانية.</p>
            
            <p>شكراً لثقتك في خدماتنا!</p>
          </div>
          <div class="footer">
            <p>منصة العملاء المحققين | +20 100 123 4567 | info@leads.com</p>
          </div>
        </div>
      </body>
      </html>
    `,
  }),

  sampleUploaded: (clientName: string, ticketTitle: string, ticketId: string) => ({
    subject: "تم رفع العينة المجانية - منصة العملاء المحققين",
    html: `
      <!DOCTYPE html>
      <html dir="rtl" lang="ar">
      <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>تم رفع العينة المجانية</title>
        <style>
          body { font-family: 'Cairo', Arial, sans-serif; direction: rtl; text-align: right; }
          .container { max-width: 600px; margin: 0 auto; padding: 20px; }
          .header { background: #8b5cf6; color: white; padding: 20px; text-align: center; border-radius: 8px 8px 0 0; }
          .content { background: #f9fafb; padding: 30px; border-radius: 0 0 8px 8px; }
          .button { display: inline-block; background: #8b5cf6; color: white; padding: 12px 24px; text-decoration: none; border-radius: 6px; margin: 20px 0; }
          .highlight { background: #dcfce7; padding: 15px; border-radius: 6px; border-right: 4px solid #16a34a; }
          .footer { text-align: center; margin-top: 30px; color: #6b7280; font-size: 14px; }
        </style>
      </head>
      <body>
        <div class="container">
          <div class="header">
            <h1>🎉 العينة المجانية جاهزة!</h1>
          </div>
          <div class="content">
            <h2>مرحباً ${clientName}،</h2>
            
            <div class="highlight">
              <p><strong>أخبار رائعة!</strong> تم رفع العينة المجانية لطلبك وهي جاهزة للتحميل الآن.</p>
            </div>
            
            <h3>تفاصيل الطلب:</h3>
            <p><strong>عنوان الطلب:</strong> ${ticketTitle}</p>
            <p><strong>رقم الطلب:</strong> ${ticketId}</p>
            
            <p>العينة تحتوي على 5 عملاء محققين كعينة مجانية لتتأكد من جودة البيانات قبل الشراء.</p>
            
            <a href="${process.env.NEXT_PUBLIC_APP_URL}/dashboard/tickets/${ticketId}" class="button">
              تحميل العينة المجانية
            </a>
            
            <p>بعد مراجعة العينة، يمكنك التواصل معنا لإتمام عملية الشراء والحصول على قاعدة البيانات الكاملة.</p>
            
            <p><strong>للتواصل:</strong> +20 100 123 4567</p>
          </div>
          <div class="footer">
            <p>منصة العملاء المحققين | +20 100 123 4567 | info@leads.com</p>
          </div>
        </div>
      </body>
      </html>
    `,
  }),

  finalDelivered: (clientName: string, ticketTitle: string, ticketId: string) => ({
    subject: "تم تسليم طلبك - منصة العملاء المحققين",
    html: `
      <!DOCTYPE html>
      <html dir="rtl" lang="ar">
      <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>تم تسليم طلبك</title>
        <style>
          body { font-family: 'Cairo', Arial, sans-serif; direction: rtl; text-align: right; }
          .container { max-width: 600px; margin: 0 auto; padding: 20px; }
          .header { background: #16a34a; color: white; padding: 20px; text-align: center; border-radius: 8px 8px 0 0; }
          .content { background: #f9fafb; padding: 30px; border-radius: 0 0 8px 8px; }
          .button { display: inline-block; background: #16a34a; color: white; padding: 12px 24px; text-decoration: none; border-radius: 6px; margin: 20px 0; }
          .success { background: #dcfce7; padding: 15px; border-radius: 6px; border-right: 4px solid #16a34a; }
          .footer { text-align: center; margin-top: 30px; color: #6b7280; font-size: 14px; }
        </style>
      </head>
      <body>
        <div class="container">
          <div class="header">
            <h1>✅ تم تسليم طلبك بنجاح!</h1>
          </div>
          <div class="content">
            <h2>مرحباً ${clientName}،</h2>
            
            <div class="success">
              <p><strong>تهانينا!</strong> تم تسليم طلبك بنجاح وقاعدة البيانات الكاملة جاهزة للتحميل.</p>
            </div>
            
            <h3>تفاصيل الطلب:</h3>
            <p><strong>عنوان الطلب:</strong> ${ticketTitle}</p>
            <p><strong>رقم الطلب:</strong> ${ticketId}</p>
            
            <p>يمكنك الآن تحميل قاعدة البيانات الكاملة من لوحة التحكم:</p>
            
            <a href="${process.env.NEXT_PUBLIC_APP_URL}/dashboard/tickets/${ticketId}" class="button">
              تحميل قاعدة البيانات
            </a>
            
            <h3>ضمان الجودة:</h3>
            <ul>
              <li>جميع البيانات محققة ومؤكدة</li>
              <li>ضمان أن أقل من 10% من الأرقام غير شغالة</li>
              <li>إمكانية الاستبدال أو الاسترداد في حالة عدم الرضا</li>
            </ul>
            
            <p>نشكرك لثقتك في خدماتنا ونتطلع للعمل معك مرة أخرى!</p>
            
            <p><strong>للدعم الفني:</strong> +20 100 123 4567</p>
          </div>
          <div class="footer">
            <p>منصة العملاء المحققين | +20 100 123 4567 | info@leads.com</p>
          </div>
        </div>
      </body>
      </html>
    `,
  }),

  adminTicketCreated: (ticketTitle: string, clientName: string, ticketId: string) => ({
    subject: `طلب جديد: ${ticketTitle}`,
    html: `
      <!DOCTYPE html>
      <html dir="rtl" lang="ar">
      <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>طلب جديد</title>
        <style>
          body { font-family: 'Cairo', Arial, sans-serif; direction: rtl; text-align: right; }
          .container { max-width: 600px; margin: 0 auto; padding: 20px; }
          .header { background: #0891b2; color: white; padding: 20px; text-align: center; border-radius: 8px 8px 0 0; }
          .content { background: #f9fafb; padding: 30px; border-radius: 0 0 8px 8px; }
          .button { display: inline-block; background: #0891b2; color: white; padding: 12px 24px; text-decoration: none; border-radius: 6px; margin: 20px 0; }
          .alert { background: #fef3c7; padding: 15px; border-radius: 6px; border-right: 4px solid #f59e0b; }
        </style>
      </head>
      <body>
        <div class="container">
          <div class="header">
            <h1>🔔 طلب جديد</h1>
          </div>
          <div class="content">
            <div class="alert">
              <p><strong>تنبيه:</strong> تم إنشاء طلب جديد ويحتاج إلى المراجعة والمعالجة.</p>
            </div>
            
            <h3>تفاصيل الطلب:</h3>
            <p><strong>عنوان الطلب:</strong> ${ticketTitle}</p>
            <p><strong>اسم العميل:</strong> ${clientName}</p>
            <p><strong>رقم الطلب:</strong> ${ticketId}</p>
            
            <p>يرجى مراجعة الطلب والتواصل مع العميل في أقرب وقت ممكن.</p>
            
            <a href="${process.env.NEXT_PUBLIC_APP_URL}/admin/tickets/${ticketId}" class="button">
              مراجعة الطلب
            </a>
          </div>
        </div>
      </body>
      </html>
    `,
  }),
}
