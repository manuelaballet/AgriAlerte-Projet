import { connectDB } from './mongodb';
import { Alert } from '@/models/Alert';

export const seedAlerts = async () => {
  await connectDB();

  const sampleAlerts = [
    {
      title: "Alerte Criquets - Région Sahel",
      description: "Migration massive de criquets pèlerins détectée. Surveillez vos cultures de mil et de sorgho.",
      severity: "high"
    },
    {
      title: "Conseil Saisonnier : Semis de Maïs",
      description: "Les pluies arrivent. C'est le moment idéal pour préparer vos sols et commencer les semis de maïs hybride.",
      severity: "low"
    },
    {
      title: "Risque de Chenilles Légionnaires",
      description: "Forte humidité favorisant l'éclosion. Vérifiez le cœur des plants de maïs tous les 2 jours.",
      severity: "medium"
    }
  ];

  try {
    // Nettoie la base actuelle pour éviter les doublons durant les tests
    await Alert.deleteMany({});
    // Insère les nouvelles données
    await Alert.insertMany(sampleAlerts);
    console.log("✅ Base de données initialisée avec succès !");
  } catch (error) {
    console.error("❌ Erreur lors du seeding :", error);
  }
};