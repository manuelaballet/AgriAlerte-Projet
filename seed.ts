import clientPromise from "@/lib/mongodb";
import { Alert } from "@/models/Alert";

export const seedAlerts = async () => {
  const client = await clientPromise;
  const db = client.db("agrialerte");

  const sampleAlerts: Alert[] = [
    {
      culture: "Mil",
      maladie: "Criquets - Région Sahel",
      niveau: "high",
      message: "Migration massive de criquets pèlerins détectée. Surveillez vos cultures de mil et de sorgho.",
      createdAt: new Date()
    },
    {
      culture: "Maïs",
      maladie: "Semis de Maïs",
      niveau: "low",
      message: "Les pluies arrivent. C'est le moment idéal pour préparer vos sols et commencer les semis de maïs hybride.",
      createdAt: new Date()
    },
    {
      culture: "Maïs",
      maladie: "Chenilles Légionnaires",
      niveau: "medium",
      message: "Forte humidité favorisant l'éclosion. Vérifiez le cœur des plants de maïs tous les 2 jours.",
      createdAt: new Date()
    }
  ];

  try {
    // Supprime toutes les alertes existantes
    await db.collection("alerts").deleteMany({});
    // Insère les nouvelles alertes
    await db.collection("alerts").insertMany(sampleAlerts);
    console.log("✅ Base de données initialisée avec succès !");
  } catch (error) {
    console.error("❌ Erreur lors du seeding :", error);
  }
};
