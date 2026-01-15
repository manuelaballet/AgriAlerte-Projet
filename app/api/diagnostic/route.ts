import { NextResponse } from 'next/server';

// Base de connaissances simplifiée (Rule-based)
const knowledgeBase: any = {
  mais: {
    'feuilles jaunes': { disease: "Carence en Azote", treatment: "Apporter de l'engrais urée.", prevention: "Rotation des cultures." },
    'taches grises': { disease: "Cercosporiose", treatment: "Fongicide systémique.", prevention: "Utiliser des semences résistantes." }
  },
  cacao: {
    'taches noires': { disease: "Pourriture brune", treatment: "Retirer les cabosses infectées.", prevention: "Élagage pour aérer." }
  }
};

export async function POST(req: Request) {
  const { culture, symptom } = await req.json();
  
  const result = knowledgeBase[culture]?.[symptom.toLowerCase()];

  if (result) {
    return NextResponse.json({ success: true, ...result });
  }

  return NextResponse.json({ 
    success: false, 
    disease: "Diagnostic inconnu", 
    treatment: "Consultez un technicien agricole local.",
    prevention: "Surveillez l'irrigation."
  });
}