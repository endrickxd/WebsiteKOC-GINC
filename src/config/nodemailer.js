const nodemailer = require('nodemailer');

let transporterInstance = null;

async function getTransporter() {
  if (transporterInstance) return transporterInstance;

  const isDev = process.env.DEVELOPMENT_MODE === 'true';
  const smtpUser = process.env.SMTP_USER;
  const smtpPass = process.env.SMTP_PASS;

  if (!smtpUser || !smtpPass) {
    console.log('[Nodemailer] SMTP credentials missing. Generating Ethereal test account with timeout...');
    try {
      const testAccountPromise = nodemailer.createTestAccount();
      const timeoutPromise = new Promise((_, reject) =>
        setTimeout(() => reject(new Error('Ethereal Account Generation Timeout')), 3000)
      );
      const testAccount = await Promise.race([testAccountPromise, timeoutPromise]);
      
      console.log(`[Nodemailer] Ethereal account generated successfully.`);
      transporterInstance = nodemailer.createTransport({
        host: testAccount.smtp.host,
        port: testAccount.smtp.port,
        secure: testAccount.smtp.secure,
        auth: {
          user: testAccount.user,
          pass: testAccount.pass
        },
        connectionTimeout: 5000,
        greetingTimeout: 5000,
        socketTimeout: 5000
      });
      return transporterInstance;
    } catch (err) {
      console.warn('[Nodemailer] Ethereal account generation failed or timed out. Using Console Logger fallback.');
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

  transporterInstance = nodemailer.createTransport({
    host: process.env.SMTP_HOST || 'smtp.ethereal.email',
    port: parseInt(process.env.SMTP_PORT) || 587,
    secure: process.env.SMTP_SECURE === 'true',
    auth: {
      user: smtpUser,
      pass: smtpPass
    },
    connectionTimeout: 5000,
    greetingTimeout: 5000,
    socketTimeout: 5000
  });

  return transporterInstance;
}

async function sendMail(mailOptions) {
  const transporter = await getTransporter();
  try {
    const info = await transporter.sendMail(mailOptions);
    if (info && info.messageId && !info.messageId.startsWith('console-log-')) {
      const previewUrl = nodemailer.getTestMessageUrl(info);
      if (previewUrl) {
        console.log(`[Nodemailer] Email Sent! Message ID: ${info.messageId}`);
        console.log(`[Nodemailer] Preview Email Link: ${previewUrl}`);
        info.previewUrl = previewUrl;
      }
    }
    return info;
  } catch (error) {
    console.warn('[Nodemailer] Failed to send email via SMTP transporter. Falling back to Console Logger mock response:', error.message);
    return {
      messageId: 'console-log-' + Date.now(),
      previewUrl: null
    };
  }
}

module.exports = { sendMail };
