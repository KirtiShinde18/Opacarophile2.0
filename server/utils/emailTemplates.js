exports.adminTemplate = ({ name, email, message, mobile }) => {
  return `
  <div style="font-family: 'Arial', sans-serif; padding:20px; background:#fff0f6;">

    <div style="max-width:600px;margin:auto;background:#ffffff;border-radius:18px;overflow:hidden;box-shadow:0 10px 30px rgba(255,182,193,0.25);">

      <!-- Header -->
      <div style="background:linear-gradient(135deg,#ff9a9e,#fad0c4);padding:22px;text-align:center;">
        <h2 style="color:#fff;margin:0;">💌 New Sweet Message</h2>
        <p style="color:#fff;font-size:12px;opacity:0.9;">Someone reached out to you ✨</p>
      </div>

      <!-- Body -->
      <div style="padding:22px;color:#444;font-size:14px;line-height:1.6;">

        <p><strong>🌸 Name:</strong> ${name}</p>
        <p><strong>💖 Email:</strong> ${email}</p>
        <p><strong>💖 Mobile:</strong> ${mobile}</p>

        <div style="margin-top:15px;padding:15px;background:#fff5f8;border-radius:14px;border-left:4px solid #ff69b4;">
          <strong>💬 Message:</strong><br/><br/>
          ${message}
        </div>

      </div>

    </div>

  </div>
  `
}

exports.userTemplate = ({ name, message }) => {
  return `
  <div style="font-family: 'Arial', sans-serif; padding:20px; background:#fff0f6;">

    <div style="max-width:600px;margin:auto;background:#ffffff;border-radius:18px;overflow:hidden;box-shadow:0 10px 30px rgba(255,182,193,0.25);">

      <!-- Header -->
      <div style="background:linear-gradient(135deg,#a18cd1,#fbc2eb);padding:22px;text-align:center;">
        <h2 style="color:#fff;margin:0;">💖 Hello ${name}!</h2>
        <p style="color:#fff;font-size:12px;opacity:0.9;">We received your lovely message ✨</p>
      </div>

      <!-- Body -->
      <div style="padding:22px;color:#444;font-size:14px;line-height:1.7;">

        <p>Thank you so much for reaching out 🌸</p>
        <p>I’ve received your message and will reply to you very soon 💌</p>

        <div style="margin-top:15px;padding:15px;background:#fdf2f8;border-radius:14px;border-left:4px solid #ff85c0;">
          <strong>💬 Your Message:</strong><br/><br/>
          ${message}
        </div>

        <p style="margin-top:25px;">
          Sending you good vibes ✨💗<br/>
          <strong>— Kirti Shinde 🌸</strong>
        </p>

      </div>

    </div>

  </div>
  `
}