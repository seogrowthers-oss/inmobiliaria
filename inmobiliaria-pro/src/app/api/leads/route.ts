import { NextResponse } from 'next/server';
import axios from 'axios';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    
    // Webhook de prueba (puedes usar Zapier, Make, o un bot de Telegram)
    const WEBHOOK_URL = process.env.LEAD_WEBHOOK_URL;
    
    if (WEBHOOK_URL) {
      try {
        await axios.post(WEBHOOK_URL, body);
      } catch (error) {
        console.error('Error sending lead to webhook:', error);
      }
    }
    
    console.log('Lead recibido:', body);
    
    return NextResponse.json({ success: true });
  } catch (error) {
    return NextResponse.json({ success: false, error: 'Invalid request' }, { status: 400 });
  }
}
