const { sendMail } = require('../config/nodemailer');

exports.sendQuoteRequest = async (req, res) => {
  try {
    const { name, email, phone, projectType, message } = req.body;

    // Server-side validation
    if (!name || !email || !projectType || !message) {
      return res.status(400).json({
        success: false,
        message: 'All fields (Name, Email, Project Type, and Message) are required.'
      });
    }

    const mailOptions = {
      from: process.env.CONTACT_SENDER || '"KOC&G INC Alerts" <no-reply@kocginc.com>',
      to: process.env.CONTACT_RECEIVER || 'info@kocginc.com',
      replyTo: email,
      subject: `[KOC&G Quote Request] ${projectType} - ${name}`,
      text: `
        New Quotation Request details:
        
        Name: ${name}
        Email: ${email}
        Phone: ${phone || 'Not provided'}
        Project Type: ${projectType}
        Message: ${message}
      `,
      html: `
        <div style="font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; max-width: 600px; color: #111; line-height: 1.6; border: 1px solid #e1e8ed; border-radius: 8px; overflow: hidden; box-shadow: 0 4px 12px rgba(0,0,0,0.05);">
          <div style="background-color: #050a11; padding: 24px; text-align: center;">
            <h1 style="color: #e6f1ff; margin: 0; font-size: 24px; font-weight: 600; letter-spacing: 0.05em;">KOC&G INC</h1>
            <span style="color: #b0c4de; font-size: 12px; text-transform: uppercase; tracking: 0.1em;">Building the Future</span>
          </div>
          <div style="padding: 24px; background: #ffffff;">
            <h2 style="color: #050a11; margin-top: 0; border-bottom: 2px solid #f0f4f8; padding-bottom: 12px; font-size: 18px;">New Quotation Request</h2>
            
            <table style="width: 100%; border-collapse: collapse; margin-bottom: 20px;">
              <tr>
                <td style="padding: 8px 0; font-weight: bold; color: #555; width: 30%;">Name:</td>
                <td style="padding: 8px 0; color: #111;">${name}</td>
              </tr>
              <tr>
                <td style="padding: 8px 0; font-weight: bold; color: #555;">Email:</td>
                <td style="padding: 8px 0; color: #111;"><a href="mailto:${email}" style="color: #0066cc; text-decoration: none;">${email}</a></td>
              </tr>
              <tr>
                <td style="padding: 8px 0; font-weight: bold; color: #555;">Phone:</td>
                <td style="padding: 8px 0; color: #111;">${phone || 'Not provided'}</td>
              </tr>
              <tr>
                <td style="padding: 8px 0; font-weight: bold; color: #555;">Project Type:</td>
                <td style="padding: 8px 0; color: #111;"><span style="background: #eef2f6; padding: 4px 8px; border-radius: 4px; font-size: 14px; font-weight: 500;">${projectType}</span></td>
              </tr>
            </table>

            <div style="margin-top: 20px;">
              <strong style="color: #555; display: block; margin-bottom: 8px;">Detailed Message:</strong>
              <div style="background-color: #f7f9fa; border-left: 4px solid #b0c4de; padding: 16px; border-radius: 4px; font-style: italic; white-space: pre-wrap; color: #333;">${message}</div>
            </div>
          </div>
          <div style="background-color: #f7f9fa; padding: 16px; text-align: center; border-top: 1px solid #e1e8ed; font-size: 11px; color: #888;">
            This email was sent dynamically via the KOC&G INC corporate website contact gateway.
          </div>
        </div>
      `
    };

    const info = await sendMail(mailOptions);

    return res.status(200).json({
      success: true,
      message: 'Quotation request sent successfully!',
      previewUrl: info.previewUrl || null
    });
  } catch (error) {
    console.error('[-] Error handling quotation submission:', error);
    return res.status(500).json({
      success: false,
      message: 'An error occurred while sending your quotation. Please try again.'
    });
  }
};
