import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { to, subject, reservationId, amount, name } = body;

    // Pour le développement: logger l'email au lieu de l'envoyer
    // En production, utiliser SendGrid ou Nodemailer
    
    console.log('=== EMAIL À ENVOYER ===');
    console.log('Destinataire:', to);
    console.log('Sujet:', subject);
    console.log('Message:');
    console.log(`
Bonjour ${name},

Nous confirmons la réception du premier paiement (50%) pour votre réservation.

Numéro de réservation: ${reservationId}
Montant reçu: ${amount}€

Nous attendons la seconde partie du paiement pour finaliser la réservation.
Vous recevrez un lien pour payer la seconde tranche par email.

Cordialement,
L'équipe Ocean Luxe Charter
    `);
    console.log('======================');

    // TODO: Implémenter l'envoi réel d'email avec SendGrid ou Nodemailer
    // Exemple avec SendGrid:
    /*
    const sgMail = require('@sendgrid/mail');
    sgMail.setApiKey(process.env.SENDGRID_API_KEY);
    
    const msg = {
      to,
      from: process.env.EMAIL_FROM,
      subject,
      html: emailContent
    };
    
    await sgMail.send(msg);
    */

    return NextResponse.json({
      success: true,
      message: 'Email envoyé avec succès (mode dev: logged to console)'
    });
  } catch (error) {
    console.error('Erreur lors de l\'envoi de l\'email:', error);
    return NextResponse.json(
      { success: false, error: 'Erreur lors de l\'envoi de l\'email' },
      { status: 500 }
    );
  }
}
