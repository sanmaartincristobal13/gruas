export const buildWhatsAppMessage = ({
  location = "Por indicar",
  serviceType = "Asistencia general",
  plate = "Sin patente",
  comments = "",
}: {
  location?: string;
  serviceType?: string;
  plate?: string;
  comments?: string;
}) => {
  const hour = new Date().getHours();

  const greeting =
    hour >= 6 && hour < 12
      ? "Buenos días"
      : hour >= 12 && hour < 20
      ? "Buenas tardes"
      : "Buenas noches";

  const finalComments =
    comments.trim() || "Sin comentarios adicionales.";

  return `${greeting} 👋

*🚨 SOLICITUD DE ASISTENCIA 🚨*

📍 *Ubicación:* ${location}
🛠️ *Servicio:* ${serviceType}
🚗 *Patente:* ${plate.toUpperCase()}
📝 *Comentarios:* ${finalComments}

⏱️ Quedo atento a su respuesta.`;
};