import { NextRequest, NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { reservationId, paypalOrderId, amount } = body;

    const reservationsPath = path.join(process.cwd(), 'data', 'reservations.json');
    const data = fs.readFileSync(reservationsPath, 'utf8');
    const reservations = JSON.parse(data);

    const reservationIndex = reservations.findIndex((r: any) => r.id === reservationId);
    
    if (reservationIndex === -1) {
      return NextResponse.json(
        { success: false, error: 'Réservation non trouvée' },
        { status: 404 }
      );
    }

    const reservation = reservations[reservationIndex];
    
    // Déterminer le statut basé sur l'option de paiement
    if (reservation.payOption === 'full') {
      reservations[reservationIndex].status = 'PAID';
    } else if (reservation.payOption === '2-tranches') {
      reservations[reservationIndex].status = 'PARTIAL_PAID';
      reservations[reservationIndex].firstPaymentAmount = amount;
      reservations[reservationIndex].firstPaymentDate = new Date().toISOString();
    }

    reservations[reservationIndex].paypalOrderId = paypalOrderId;
    
    fs.writeFileSync(reservationsPath, JSON.stringify(reservations, null, 2));

    // Si c'est un paiement en 2 tranches, envoyer un email automatique
    if (reservation.payOption === '2-tranches') {
      // Appeler l'API d'envoi d'email
      await fetch(`${process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:5000'}/api/send-email`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          to: reservation.email,
          subject: `Confirmation - 1er paiement reçu`,
          reservationId,
          amount,
          name: reservation.name
        }),
      });
    }

    return NextResponse.json({
      success: true,
      message: 'Paiement capturé avec succès',
      status: reservations[reservationIndex].status
    });
  } catch (error) {
    console.error('Erreur lors de la capture du paiement:', error);
    return NextResponse.json(
      { success: false, error: 'Erreur lors de la capture du paiement' },
      { status: 500 }
    );
  }
}
