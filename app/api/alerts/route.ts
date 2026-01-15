import { NextResponse } from 'next/server';
import { connectDB } from '@/lib/mongodb';
import { Alert } from '@/models/Alert';

export async function GET() {
  try {
    await connectDB();
    const alerts = await Alert.find().sort({ date: -1 });
    return NextResponse.json(alerts);
  } catch (error) {
    return NextResponse.json({ error: "Erreur de connexion" }, { status: 500 });
  }
}