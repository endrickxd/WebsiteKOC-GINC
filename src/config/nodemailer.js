const nodemailer = require('nodemailer');

let transporterInstance = null;

// Retrieves or initializes the cached transporter instance
async function getTransporter() {
  if (transporterInstance) return transporterInstance;

  const isDev = process.env.DEVELOPMENT_MODE === 'true';
  const smtpUser = process.env.SMTP_USER;
  const smtpPass = process.env.SMTP_PASS;

  // Use Ethereal test SMTP if in dev mode and credentials are empty
  if (isDev && (!smtpUser || !smtpPass)) {
    console.log('[Nodemailer] SMTP credentials missing in development. Generating Ethereal test account...');
    try {
      const testAccount = await nodemailer.createTestAccount();
      console.log(`[Nodemailer] Ethereal account generated:`);
      console.log(` - User: ${testAccount.user}`);
      console.log(` - Host: ${testAccount.smtp.host}`);

      transporterInstance = nodemailer.createTransport({
        host: testAccount.smtp.host,
        port: testAccount.smtp.port,
        secure: testAccount.smtp.secure,
        auth: {
          user: testAccount.user,
          pass: testAccount.pass
        }
      });
      return transporterInstance;
    } catch (err) {
      console.warn('[Nodemailer] Failed to create Ethereal account. Using Console Logger fallback.');
      transporterInstance = {
        sendMail: async (options) => {
          console.log('\n--- MAIL LOG FALLBACK ---');
          console.log('From:', options.from);
          console.log('To:', options.to);
          console.log('Subject:', options.subject);
          console.log('Body:', options.text);
          if (options.attachments) {
            console.log('Attachments:', options.attachments.map(a => a.filename));
          }
          console.log('-------------------------\n');
          return { messageId: 'console-log-' + Date.now(), previewUrl: null };
        }
      };
      return transporterInstance;
    }
  }

  // Production Transporter using environment variables
  transporterInstance = nodemailer.createTransport({
    host: process.env.SMTP_HOST || 'smtp.ethereal.email',
    port: parseInt(process.env.SMTP_PORT) || 587,
    secure: process.env.SMTP_SECURE === 'true',
    auth: {
      user: smtpUser || '',
      pass: smtpPass || ''
    }
  });

  return transporterInstance;
}

// Wrapper utility to send emails and output Ethereal previews in the console
async function sendMail(mailOptions) {
  const transporter = await getTransporter();
  const info = await transporter.sendMail(mailOptions);
  
  if (info) {
    const previewUrl = nodemailer.getTestMessageUrl(info);
    if (previewUrl) {
      console.log(`[Nodemailer] Email Sent! Message ID: ${info.messageId}`);
      console.log(`[Nodemailer] Preview Email Link: ${previewUrl}`);
      info.previewUrl = previewUrl;
    }
  }
  return info;
}

module.exports = { sendMail };
