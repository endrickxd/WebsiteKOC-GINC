const fs = require('fs');
const { sendMail } = require('../config/nodemailer');

exports.submitJobApplication = async (req, res) => {
  const file = req.file;

  try {
    const { name, email, phone, position, message } = req.body;

    if (!name || !email || !position) {
      return res.status(400).json({
        success: false,
        message: 'Name, Email, and Position fields are required.'
      });
    }

    if (!file) {
      return res.status(400).json({
        success: false,
        message: 'Please upload your resume in PDF format (.pdf).'
      });
    }

    const mailOptions = {
      from: process.env.CONTACT_SENDER || '"KOC&G INC Careers" <no-reply@kocginc.com>',
      to: process.env.CONTACT_RECEIVER || 'info@kocginc.com',
      replyTo: email,
      subject: `[KOC&G Career Application] ${position} - ${name}`,
      text: `
        New Career Application details:
        
        Name: ${name}
        Email: ${email}
        Phone: ${phone || 'Not provided'}
        Position: ${position}
        Message / Cover Letter: ${message || 'No additional message provided'}
      `,
      html: `
        <div style="font-family: 'Segoe UI', -apple-system, BlinkMacSystemFont, Roboto, Helvetica, Arial, sans-serif; max-width: 600px; margin: 0 auto; color: #f0f4f9; background-color: #050a11; border: 1px solid #1c2b3e; border-radius: 16px; overflow: hidden; box-shadow: 0 10px 30px rgba(0,0,0,0.45);">
          <div style="background: linear-gradient(135deg, #050a11 0%, #0c182a 100%); padding: 32px 24px; text-align: center; border-bottom: 1px solid #1c2b3e;">
            <div style="font-size: 28px; font-weight: 800; color: #e6f1ff; letter-spacing: 0.08em; text-transform: uppercase; margin: 0;">KOC&G <span style="color: #b0c4de;">INC</span></div>
            <div style="color: #8fa0b5; font-size: 11px; text-transform: uppercase; letter-spacing: 0.2em; margin-top: 6px;">Building the Future</div>
          </div>
          <div style="padding: 32px 24px;">
            <div style="font-size: 20px; font-weight: 700; color: #e6f1ff; margin-bottom: 24px; border-left: 3px solid #b0c4de; padding-left: 12px;">New Job Application</div>
            
            <table style="width: 100%; border-collapse: collapse; margin-bottom: 30px;">
              <tr>
                <td style="padding: 12px 0; border-bottom: 1px solid #132237; font-size: 14px; font-weight: 600; color: #8fa0b5; width: 35%;">Applicant Name:</td>
                <td style="padding: 12px 0; border-bottom: 1px solid #132237; font-size: 15px; color: #f0f4f9; font-weight: 500;">${name}</td>
              </tr>
              <tr>
                <td style="padding: 12px 0; border-bottom: 1px solid #132237; font-size: 14px; font-weight: 600; color: #8fa0b5;">Email Address:</td>
                <td style="padding: 12px 0; border-bottom: 1px solid #132237; font-size: 15px; color: #f0f4f9;"><a href="mailto:${email}" style="color: #e6f1ff; text-decoration: underline;">${email}</a></td>
              </tr>
              <tr>
                <td style="padding: 12px 0; border-bottom: 1px solid #132237; font-size: 14px; font-weight: 600; color: #8fa0b5;">Phone Number:</td>
                <td style="padding: 12px 0; border-bottom: 1px solid #132237; font-size: 15px; color: #f0f4f9;">${phone || 'Not provided'}</td>
              </tr>
              <tr>
                <td style="padding: 12px 0; border-bottom: 1px solid #132237; font-size: 14px; font-weight: 600; color: #8fa0b5;">Position:</td>
                <td style="padding: 12px 0; border-bottom: 1px solid #132237; font-size: 14px; color: #050a11;"><span style="background-color: #b0c4de; padding: 4px 10px; border-radius: 4px; font-weight: 700; text-transform: uppercase; font-size: 11px; letter-spacing: 0.05em; display: inline-block;">${position}</span></td>
              </tr>
            </table>

            <div style="background-color: #0c182a; border-left: 3px solid #b0c4de; border-radius: 8px; padding: 20px; margin-top: 20px; margin-bottom: 24px;">
              <div style="font-size: 13px; font-weight: 700; color: #8fa0b5; text-transform: uppercase; letter-spacing: 0.1em; margin-bottom: 10px;">Cover Letter / Background:</div>
              <div style="font-size: 14px; line-height: 1.7; color: #f0f4f9; white-space: pre-wrap;">${message || 'No additional text provided.'}</div>
            </div>

            <table style="width: 100%; background-color: rgba(176, 196, 222, 0.08); border: 1px dashed #1c2b3e; border-radius: 8px; padding: 16px;">
              <tr>
                <td style="font-size: 20px; width: 40px; vertical-align: middle; text-align: center;">📎</td>
                <td style="font-size: 13px; color: #b0c4de; line-height: 1.4;">
                  <strong>Attached PDF Resume:</strong><br>
                  <code style="color: #e6f1ff; font-family: monospace; font-size: 12px;">${file.originalname}</code> (received and stored in temp files).
                </td>
              </tr>
            </table>
          </div>
          <div style="background-color: #03060a; padding: 20px; text-align: center; border-top: 1px solid #1c2b3e; font-size: 11px; color: #8fa0b5; letter-spacing: 0.02em;">
            This transmission was generated securely via the KOC&G INC career portal.
          </div>
        </div>
      `,
      attachments: [
        {
          filename: file.originalname,
          path: file.path
        }
      ]
    };

    const info = await sendMail(mailOptions);

    return res.status(200).json({
      success: true,
      message: 'Application and resume submitted successfully!',
      previewUrl: info.previewUrl || null
    });
  } catch (error) {
    console.error('[-] Error handling job application:', error);
    return res.status(500).json({
      success: false,
      message: 'An error occurred while processing your application. Please try again.'
    });
  } finally {
    if (file && file.path && fs.existsSync(file.path)) {
      fs.unlink(file.path, (err) => {
        if (err) {
          console.error(`[-] Failed to delete temporary upload file at ${file.path}:`, err);
        } else {
          console.log(`[+] Cleaned up temporary upload file: ${file.path}`);
        }
      });
    }
  }
};
