import { NextResponse } from 'next/server';

export async function POST(req: Request) {
  try {
    const webhookUrl =
      process.env.CONTACT_WEBHOOK_URL || process.env.NEXT_PUBLIC_CONTACT_WEBHOOK_URL;

    if (!webhookUrl) {
      return NextResponse.json(
        { success: false, error: 'Contact webhook URL is not configured on server' },
        { status: 500 }
      );
    }

    const payload = await req.json();

    const response = await fetch(webhookUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
      redirect: 'follow',
    });

    const text = await response.text();
    let result: unknown = null;
    try {
      result = text ? JSON.parse(text) : null;
    } catch {
      result = { raw: text };
    }

    if (!response.ok) {
      return NextResponse.json(
        { success: false, error: 'Webhook request failed', details: result },
        { status: 502 }
      );
    }

    return NextResponse.json({ success: true, result });
  } catch (error) {
    return NextResponse.json(
      {
        success: false,
        error: error instanceof Error ? error.message : 'Unexpected server error',
      },
      { status: 500 }
    );
  }
}
