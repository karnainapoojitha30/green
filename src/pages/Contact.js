// import React from "react";
// import "./Contact.css";

// function Contact() {
//   return (
//     <div className="contact-container">
//       <h1 className="contact-title">Contact Us 🌿</h1>

//       <div className="contact-content">
        
//         {/* Contact Information */}
//         <div className="contact-info">
//           <h2>Get In Touch</h2>
//           <p>We’d love to hear from you! Reach out to us for plant care tips or product inquiries.</p>

//           <div className="info-item">
//             <strong>📍 Address:</strong>
//             <p>Srikakulam, Andhra Pradesh, India</p>
//           </div>

//           <div className="info-item">
//             <strong>📞 Phone:</strong>
//             <p>+91 98765 43210</p>
//           </div>

//           <div className="info-item">
//             <strong>📧 Email:</strong>
//             <p>Gogreen@gmail.com</p>
//           </div>
//         </div>

//         {/* Contact Form */}
//         <div className="contact-form">
//           <h2>Send a Message</h2>

//           <form>
//             <input type="text" placeholder="Your Name" required />
//             <input type="email" placeholder="Your Email" required />
//             <textarea placeholder="Your Message" rows="5" required></textarea>
//             <button type="submit">Send Message</button>
//           </form>

//         </div>

//       </div>
//     </div>
//   );
// }

// export default Contact;




import React from "react";
import "./Contact.css";

function Contact() {

  const phoneNumber = "919876543210"; // your WhatsApp number (country code required)
  const message = "Hi, I want to know more about your plants 🌿";

  const whatsappLink = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;

  return (
    <div className="contact-container">
      <h1 className="contact-title">Contact Us 🌿</h1>

      <div className="contact-content">

        {/* Contact Information */}
        <div className="contact-info">
          <h2>Get In Touch</h2>
          <p>
            We’d love to hear from you! Reach out to us for plant care tips or
            product inquiries.
          </p>

          <div className="info-item">
            <strong>📍 Address:</strong>
            <p>Srikakulam, Andhra Pradesh, India</p>
          </div>

          <div className="info-item">
            <strong>📞 Phone:</strong>
            <p>+91 98765 43210</p>
          </div>

          <div className="info-item">
            <strong>📧 Email:</strong>
            <p>Gogreen@gmail.com</p>
          </div>

          {/* WhatsApp Contact */}
          <div className="whatsapp-contact">
            <a
              href={whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="whatsapp-btn"
            >
              💬 Chat on WhatsApp
            </a>
          </div>

        </div>

        {/* Contact Form */}
        <div className="contact-form">
          <h2>Send a Message</h2>

          <form>
            <input type="text" placeholder="Your Name" required />
            <input type="email" placeholder="Your Email" required />
            <textarea
              placeholder="Your Message"
              rows="5"
              required
            ></textarea>
            <button type="submit">Send Message</button>
          </form>

        </div>

      </div>
    </div>
  );
}

export default Contact;