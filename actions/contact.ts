'use server';

import { Resend } from 'resend';
import { z } from 'zod';

const resend = new Resend(process.env.RESEND_API_KEY);

// Contact form schema with French validation messages
const contactSchema = z.object({
  firstName: z.string().min(2, 'Le prénom doit contenir au moins 2 caractères'),
  lastName: z.string().min(2, 'Le nom doit contenir au moins 2 caractères'),
  email: z.string().email('Adresse email invalide'),
  phone: z.string().min(8, 'Numéro de téléphone invalide'),
  message: z.string().min(10, 'Le message doit contenir au moins 10 caractères'),
});

export type ContactData = z.infer<typeof contactSchema>;

export async function submitContactForm(formData: ContactData) {
  try {
    // Validate the data
    const validatedData = contactSchema.parse(formData);

    // Create email content
    const emailHtml = `
      <!DOCTYPE html>
      <html>
        <head>
          <meta charset="utf-8">
          <style>
            body { 
              font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; 
              line-height: 1.6; 
              color: #333; 
              margin: 0; 
              padding: 0; 
            }
            .container { 
              max-width: 600px; 
              margin: 0 auto; 
              background: #ffffff; 
              border-radius: 12px; 
              overflow: hidden; 
              box-shadow: 0 4px 20px rgba(0, 0, 0, 0.1); 
            }
            .header { 
              background: linear-gradient(135deg, #1e40af, #3b82f6); 
              color: white; 
              padding: 30px 20px; 
              text-align: center; 
            }
            .header h1 { 
              margin: 0; 
              font-size: 28px; 
              font-weight: 700; 
            }
            .header p { 
              margin: 8px 0 0 0; 
              opacity: 0.9; 
              font-size: 16px; 
            }
            .content { 
              padding: 40px 30px; 
              background: #f8fafc; 
            }
            .contact-info { 
              background: white; 
              padding: 25px; 
              border-radius: 12px; 
              border-left: 5px solid #3b82f6; 
              box-shadow: 0 2px 10px rgba(0, 0, 0, 0.05); 
            }
            .info-section { 
              margin-bottom: 25px; 
            }
            .info-section:last-child { 
              margin-bottom: 0; 
            }
            .info-title { 
              font-size: 18px; 
              font-weight: 600; 
              color: #1f2937; 
              margin-bottom: 15px; 
              display: flex; 
              align-items: center; 
              gap: 8px; 
            }
            .info-grid { 
              display: grid; 
              grid-template-columns: 1fr 1fr; 
              gap: 20px; 
              margin-bottom: 20px; 
            }
            .info-item { 
              background: #f1f5f9; 
              padding: 15px; 
              border-radius: 8px; 
            }
            .info-label { 
              font-weight: 600; 
              color: #475569; 
              font-size: 14px; 
              margin-bottom: 5px; 
            }
            .info-value { 
              color: #1e293b; 
              font-size: 16px; 
              font-weight: 500; 
            }
            .message-section { 
              background: #f1f5f9; 
              padding: 20px; 
              border-radius: 8px; 
              margin-top: 15px; 
            }
            .message-text { 
              color: #1e293b; 
              font-size: 16px; 
              line-height: 1.7; 
              white-space: pre-wrap; 
            }
            .footer { 
              background: #1e293b; 
              color: #94a3b8; 
              padding: 20px; 
              text-align: center; 
              font-size: 14px; 
            }
            .emoji { 
              font-size: 20px; 
            }
            @media (max-width: 600px) {
              .info-grid { 
                grid-template-columns: 1fr; 
                gap: 15px; 
              }
              .content { 
                padding: 30px 20px; 
              }
            }
          </style>
        </head>
        <body>
          <div class="container">
            <div class="header">
              <h1>✉️ Nouveau Message de Contact</h1>
              <p>Vous avez reçu un nouveau message depuis votre site web</p>
            </div>
            
            <div class="content">
              <div class="contact-info">
                <!-- Contact Information -->
                <div class="info-section">
                  <h2 class="info-title">
                    <span class="emoji">👤</span>
                    Informations de Contact
                  </h2>
                  <div class="info-grid">
                    <div class="info-item">
                      <div class="info-label">Prénom</div>
                      <div class="info-value">${validatedData.firstName}</div>
                    </div>
                    <div class="info-item">
                      <div class="info-label">Nom</div>
                      <div class="info-value">${validatedData.lastName}</div>
                    </div>
                    <div class="info-item">
                      <div class="info-label">Email</div>
                      <div class="info-value">${validatedData.email}</div>
                    </div>
                    <div class="info-item">
                      <div class="info-label">Téléphone</div>
                      <div class="info-value">${validatedData.phone}</div>
                    </div>
                  </div>
                </div>

                <!-- Message Section -->
                <div class="info-section">
                  <h2 class="info-title">
                    <span class="emoji">💬</span>
                    Message du Client
                  </h2>
                  <div class="message-section">
                    <div class="message-text">${validatedData.message}</div>
                  </div>
                </div>
              </div>
            </div>

            <div class="footer">
              <p>Ce message a été envoyé depuis le formulaire de contact de votre site web</p>
              <p>Vous pouvez répondre directement à cet email</p>
            </div>
          </div>
        </body>
      </html>
    `;

    // Send email using Resend
    const { data, error } = await resend.emails.send({
      from: 'Contact <onboarding@resend.dev>', // Replace with your verified domain
      to: [process.env.OWNER_EMAIL || 'your-email@example.com'], // Your email
      subject: `💬 Nouveau message de ${validatedData.firstName} ${validatedData.lastName}`,
      html: emailHtml,
      replyTo: validatedData.email, // Allow direct reply to the sender
    });

    if (error) {
      console.error('Resend error:', error);
      return { 
        success: false, 
        error: 'Erreur lors de l\'envoi du message. Veuillez réessayer.' 
      };
    }

    return { 
      success: true, 
      message: 'Votre message a été envoyé avec succès! Nous vous répondrons bientôt.',
      data 
    };

  } catch (error) {
    console.error('Server action error:', error);
    
    if (error instanceof z.ZodError) {
      return { 
        success: false, 
        error: 'Veuillez vérifier les informations saisies', 
        fieldErrors: error.flatten().fieldErrors 
      };
    }
    
    return { 
      success: false, 
      error: 'Une erreur inattendue s\'est produite. Veuillez réessayer.' 
    };
  }
}