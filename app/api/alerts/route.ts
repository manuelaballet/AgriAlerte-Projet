import { NextResponse } from "next/server";

export async function GET() {
  return NextResponse.json([
    {
      culture: "Maïs",
      maladie: "Chenilles légionnaires",
      niveau: "élevé",
      message: "Surveillez les feuilles et appliquez un traitement adapté.",
    },
    {
      culture: "Riz",
      maladie: "Pyriculariose",
      niveau: "moyen",
      message: "Risque élevé en période humide.",
    },
  ]);
}
