'use server';

import { Resend } from 'resend';
import { z } from 'zod';
import { PICKUP_LOCATIONS } from '@/types/car';

const resend = new Resend(process.env.RESEND_API_KEY);

// Create the schema
const reservationSchema = z.object({
  fullName: z.string().min(2, 'Le nom complet doit contenir au moins 2 caractères'),
  email: z.string().email('Email invalide'),
  phone: z.string().min(8, 'Numéro de téléphone invalide'),
  pickupLocation: z.string().refine(
    (val): val is typeof PICKUP_LOCATIONS[number] => PICKUP_LOCATIONS.includes(val as typeof PICKUP_LOCATIONS[number]),
    { message: 'Veuillez sélectionner un lieu de prise en charge valide' }
  ),
  pickupDate: z.string().min(1, 'Date de prise en charge requise'),
  returnLocation: z.string().refine(
    (val): val is typeof PICKUP_LOCATIONS[number] => PICKUP_LOCATIONS.includes(val as typeof PICKUP_LOCATIONS[number]),
    { message: 'Veuillez sélectionner un lieu de retour valide' }
  ),
  returnDate: z.string().min(1, 'Date de retour requise'),
  message: z.string().optional(),
  carName: z.string(),
  carPrice: z.string(),
  carCategory: z.string(),
  carSlug: z.string(),
});

export type ReservationData = z.infer<typeof reservationSchema>;

export async function submitReservation(formData: ReservationData) {
  try {
    // Validate the data
    const validatedData = reservationSchema.parse(formData);

    // Create email content
    const emailHtml = `
      <!DOCTYPE html>
      <html>
        <head>
          <meta charset="utf-8">
          <style>
            body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
            .container { max-width: 600px; margin: 0 auto; padding: 20px; }
            .header { background: linear-gradient(135deg, #1e40af, #3b82f6); color: white; padding: 20px; border-radius: 8px 8px 0 0; }
            .content { background: #f9fafb; padding: 30px; border-radius: 0 0 8px 8px; }
            .car-info { background: white; padding: 20px; border-radius: 8px; margin-bottom: 20px; border-left: 4px solid #3b82f6; }
            .reservation-details { background: white; padding: 20px; border-radius: 8px; }
            .detail-row { display: flex; padding: 10px 0; border-bottom: 1px solid #e5e7eb; }
            .detail-label { font-weight: bold; min-width: 150px; color: #374151; }
            .detail-value { color: #6b7280; }
            .no-border { border-bottom: none; }
            .message-box { background: #f3f4f6; padding: 15px; border-radius: 6px; margin-top: 10px; }
          </style>
        </head>
        <body>
          <div class="container">
            <div class="header">
              <h1 style="margin: 0;">Nouvelle Demande de Réservation</h1>
              <p style="margin: 5px 0 0 0; opacity: 0.9;">Une nouvelle réservation a été soumise sur votre site web</p>
            </div>
            
            <div class="content">
              <!-- Car Information -->
              <div class="car-info">
                <h2 style="color: #1f2937; margin-top: 0;">🚗 Véhicule Sélectionné</h2>
                <div class="detail-row">
                  <div class="detail-label">Véhicule:</div>
                  <div class="detail-value">${validatedData.carName}</div>
                </div>
                <div class="detail-row">
                  <div class="detail-label">Catégorie:</div>
                  <div class="detail-value">${validatedData.carCategory}</div>
                </div>
                <div class="detail-row no-border">
                  <div class="detail-label">Prix:</div>
                  <div class="detail-value">${validatedData.carPrice}</div>
                </div>
              </div>

              <!-- Customer Information -->
              <div class="reservation-details">
                <h2 style="color: #1f2937; margin-top: 0;">👤 Informations Client</h2>
                <div class="detail-row">
                  <div class="detail-label">Nom complet:</div>
                  <div class="detail-value">${validatedData.fullName}</div>
                </div>
                <div class="detail-row">
                  <div class="detail-label">Email:</div>
                  <div class="detail-value">${validatedData.email}</div>
                </div>
                <div class="detail-row">
                  <div class="detail-label">Téléphone:</div>
                  <div class="detail-value">${validatedData.phone}</div>
                </div>
                
                <h3 style="color: #1f2937; margin-top: 30px; margin-bottom: 15px;">📍 Détails de Location</h3>
                <div class="detail-row">
                  <div class="detail-label">Lieu de prise en charge:</div>
                  <div class="detail-value">${validatedData.pickupLocation}</div>
                </div>
                <div class="detail-row">
                  <div class="detail-label">Date de prise en charge:</div>
                  <div class="detail-value">${new Date(validatedData.pickupDate).toLocaleDateString('fr-FR', { 
                    weekday: 'long', 
                    year: 'numeric', 
                    month: 'long', 
                    day: 'numeric' 
                  })}</div>
                </div>
                <div class="detail-row">
                  <div class="detail-label">Lieu de retour:</div>
                  <div class="detail-value">${validatedData.returnLocation}</div>
                </div>
                <div class="detail-row no-border">
                  <div class="detail-label">Date de retour:</div>
                  <div class="detail-value">${new Date(validatedData.returnDate).toLocaleDateString('fr-FR', { 
                    weekday: 'long', 
                    year: 'numeric', 
                    month: 'long', 
                    day: 'numeric' 
                  })}</div>
                </div>

                ${validatedData.message ? `
                  <h3 style="color: #1f2937; margin-top: 30px; margin-bottom: 15px;">💬 Message du Client</h3>
                  <div class="message-box">
                    ${validatedData.message}
                  </div>
                ` : ''}
              </div>
            </div>
          </div>
        </body>
      </html>
    `;

    // Send email using Resend
    const { data, error } = await resend.emails.send({
      from: 'Réservations <onboarding@resend.dev>', // Replace with your verified domain
      to: [process.env.OWNER_EMAIL || 'your-email@example.com'], // Your email
      subject: `Nouvelle réservation - ${validatedData.carName} par ${validatedData.fullName}`,
      html: emailHtml,
      replyTo: validatedData.email,
    });

    if (error) {
      console.error('Resend error:', error);
      return { success: false, error: 'Erreur lors de l\'envoi de l\'email' };
    }

    return { success: true, data };
  } catch (error) {
    console.error('Server action error:', error);
    
    if (error instanceof z.ZodError) {
      return { 
        success: false, 
        error: 'Données invalides', 
        fieldErrors: error.flatten().fieldErrors 
      };
    }
    
    return { success: false, error: 'Une erreur inattendue s\'est produite' };
  }
}