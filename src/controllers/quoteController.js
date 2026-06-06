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
        <div style="font-family: 'Segoe UI', -apple-system, BlinkMacSystemFont, Roboto, Helvetica, Arial, sans-serif; max-width: 600px; margin: 0 auto; color: #f0f4f9; background-color: #050a11; border: 1px solid #1c2b3e; border-radius: 16px; overflow: hidden; box-shadow: 0 10px 30px rgba(0,0,0,0.45);">
          <div style="background: linear-gradient(135deg, #050a11 0%, #0c182a 100%); padding: 32px 24px; text-align: center; border-bottom: 1px solid #1c2b3e;">
            <div style="font-size: 28px; font-weight: 800; color: #e6f1ff; letter-spacing: 0.08em; text-transform: uppercase; margin: 0;">KOC&G <span style="color: #b0c4de;">INC</span></div>
            <div style="color: #8fa0b5; font-size: 11px; text-transform: uppercase; letter-spacing: 0.2em; margin-top: 6px;">Building the Future</div>
          </div>
          <div style="padding: 32px 24px;">
            <div style="font-size: 20px; font-weight: 700; color: #e6f1ff; margin-bottom: 24px; border-left: 3px solid #b0c4de; padding-left: 12px;">New Quotation Request</div>
            
            <table style="width: 100%; border-collapse: collapse; margin-bottom: 30px;">
              <tr>
                <td style="padding: 12px 0; border-bottom: 1px solid #132237; font-size: 14px; font-weight: 600; color: #8fa0b5; width: 35%;">Client / Company:</td>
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
                <td style="padding: 12px 0; border-bottom: 1px solid #132237; font-size: 14px; font-weight: 600; color: #8fa0b5;">System Glazing:</td>
                <td style="padding: 12px 0; border-bottom: 1px solid #132237; font-size: 14px; color: #050a11;"><span style="background-color: #b0c4de; padding: 4px 10px; border-radius: 4px; font-weight: 700; text-transform: uppercase; font-size: 11px; letter-spacing: 0.05em; display: inline-block;">${projectType}</span></td>
              </tr>
            </table>

            <div style="background-color: #0c182a; border-left: 3px solid #b0c4de; border-radius: 8px; padding: 20px; margin-top: 20px;">
              <div style="font-size: 13px; font-weight: 700; color: #8fa0b5; text-transform: uppercase; letter-spacing: 0.1em; margin-bottom: 10px;">Scope & Specifications:</div>
              <div style="font-size: 14px; line-height: 1.7; color: #f0f4f9; white-space: pre-wrap;">${message}</div>
            </div>
          </div>
          <div style="background-color: #03060a; padding: 20px; text-align: center; border-top: 1px solid #1c2b3e; font-size: 11px; color: #8fa0b5; letter-spacing: 0.02em;">
            This transmission was generated securely via the KOC&G INC quotation gateway.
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
