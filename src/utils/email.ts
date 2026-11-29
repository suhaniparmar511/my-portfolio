import emailjs from '@emailjs/browser';

export interface ContactFormPayload {
  fullName: string;
  email: string;
  subject: string;
  message: string;
  recipientEmail: string;
}

export interface EmailSendResult {
  status: 'sent' | 'error';
  message: string;
}

export function isEmailServiceConfigured(): boolean {
  const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID;
  const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
  const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

  return Boolean(
    serviceId &&
      templateId &&
      publicKey &&
      serviceId !== 'your_service_id' &&
      templateId !== 'your_template_id' &&
      publicKey !== 'your_public_key'
  );
}

export async function sendContactEmail(
  payload: ContactFormPayload
): Promise<EmailSendResult> {
  if (!isEmailServiceConfigured()) {
    return {
      status: 'error',
      message:
        'Unable to send message right now. Please configure EmailJS keys in .env or email suhaniparmar04@gmail.com directly.',
    };
  }

  try {
    const response = await emailjs.send(
      import.meta.env.VITE_EMAILJS_SERVICE_ID as string,
      import.meta.env.VITE_EMAILJS_TEMPLATE_ID as string,
      {
        from_name: payload.fullName,
        from_email: payload.email,
        reply_to: payload.email,
        subject: payload.subject,
        message: payload.message,
        to_email: payload.recipientEmail,
      },
      {
        publicKey: import.meta.env.VITE_EMAILJS_PUBLIC_KEY as string,
      }
    );

    if (response.status !== 200) {
      return {
        status: 'error',
        message: 'Unable to send message right now. Please try again later.',
      };
    }

    return {
      status: 'sent',
      message: 'Message sent successfully! Thank you for contacting me.',
    };
  } catch {
    return {
      status: 'error',
      message:
        'Failed to send message. Please check your connection or EmailJS configuration and try again.',
    };
  }
}
