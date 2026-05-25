const fs = require('fs');
const { sendMail } = require('../config/nodemailer');

exports.submitJobApplication = async (req, res) => {
  const file = req.file;

  try {
    const { name, email, phone, position, message } = req.body;

    // Validate fields
    if (!name || !email || !position) {
      return res.status(400).json({
        success: false,
        message: 'Name, Email, and Position fields are required.'
      });
    }

    // Validate uploaded file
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
        <div style="font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; max-width: 600px; color: #111; line-height: 1.6; border: 1px solid #e1e8ed; border-radius: 8px; overflow: hidden; box-shadow: 0 4px 12px rgba(0,0,0,0.05);">
          <div style="background-color: #050a11; padding: 24px; text-align: center;">
            <h1 style="color: #e6f1ff; margin: 0; font-size: 24px; font-weight: 600; letter-spacing: 0.05em;">KOC&G INC</h1>
            <span style="color: #b0c4de; font-size: 12px; text-transform: uppercase; tracking: 0.1em;">Building the Future</span>
          </div>
          <div style="padding: 24px; background: #ffffff;">
            <h2 style="color: #050a11; margin-top: 0; border-bottom: 2px solid #f0f4f8; padding-bottom: 12px; font-size: 18px;">New Job Application</h2>
            
            <table style="width: 100%; border-collapse: collapse; margin-bottom: 20px;">
              <tr>
                <td style="padding: 8px 0; font-weight: bold; color: #555; width: 30%;">Applicant Name:</td>
                <td style="padding: 8px 0; color: #111;">${name}</td>
              </tr>
              <tr>
                <td style="padding: 8px 0; font-weight: bold; color: #555;">Email Address:</td>
                <td style="padding: 8px 0; color: #111;"><a href="mailto:${email}" style="color: #0066cc; text-decoration: none;">${email}</a></td>
              </tr>
              <tr>
                <td style="padding: 8px 0; font-weight: bold; color: #555;">Phone Number:</td>
                <td style="padding: 8px 0; color: #111;">${phone || 'Not provided'}</td>
              </tr>
              <tr>
                <td style="padding: 8px 0; font-weight: bold; color: #555;">Position Applied:</td>
                <td style="padding: 8px 0; color: #111;"><span style="background: #eef2f6; padding: 4px 8px; border-radius: 4px; font-size: 14px; font-weight: 500;">${position}</span></td>
              </tr>
            </table>

            <div style="margin-top: 20px;">
              <strong style="color: #555; display: block; margin-bottom: 8px;">Cover Letter / Comments:</strong>
              <div style="background-color: #f7f9fa; border-left: 4px solid #b0c4de; padding: 16px; border-radius: 4px; font-style: italic; white-space: pre-wrap; color: #333;">${message || 'No cover letter attached.'}</div>
            </div>

            <p style="margin-top: 24px; padding: 12px; background-color: #eaf2f8; border-radius: 6px; color: #1d6fa5; font-size: 13px;">
              📎 <strong>Resume Attached:</strong> The applicant's original PDF file (<code>${file.originalname}</code>) is attached to this message.
            </p>
          </div>
          <div style="background-color: #f7f9fa; padding: 16px; text-align: center; border-top: 1px solid #e1e8ed; font-size: 11px; color: #888;">
            This email was sent dynamically via the KOC&G INC corporate career portal.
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
    // Safely cleanup the file from local uploads directory to conserve server disk space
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
