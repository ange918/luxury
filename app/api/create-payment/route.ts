import { NextRequest, NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { yachtId, name, email, phone, startDate, endDate, payOption } = body;

    const reservationId = `RES-${Date.now()}`;
    
    const reservationsPath = path.join(process.cwd(), 'data', 'reservations.json');
    let reservations = [];
    
    try {
      const data = fs.readFileSync(reservationsPath, 'utf8');
      reservations = JSON.parse(data);
    } catch (error) {
      // Si le fichier n'existe pas, on démarre avec un tableau vide
    }

    const newReservation = {
      id: reservationId,
      yachtId,
      name,
      email,
      phone,
      startDate,
      endDate,
      payOption,
      status: 'PENDING',
      createdAt: new Date().toISOString()
    };

    reservations.push(newReservation);
    fs.writeFileSync(reservationsPath, JSON.stringify(reservations, null, 2));

    return NextResponse.json({
      success: true,
      reservationId,
      message: 'Réservation créée avec succès'
    });
  } catch (error) {
    console.error('Erreur lors de la création de la réservation:', error);
    return NextResponse.json(
      { success: false, error: 'Erreur lors de la création de la réservation' },
      { status: 500 }
    );
  }
}
