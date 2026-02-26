"use client";

import { MapPin } from "lucide-react";

export default function ShareLocationButton() {
  const shareLocation = () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        function (position) {
          const lat = position.coords.latitude;
          const lon = position.coords.longitude;
          const message = encodeURIComponent(
            `Salut Gicu! Am nevoie de tractare la această locație: https://www.google.com/maps/search/?api=1&query=${lat},${lon}`
          );
          window.open(`https://wa.me/40722123456?text=${message}`, "_blank");
        },
        function (error) {
          alert("Nu am putut accesa locația. Vă rugăm să ne trimiteți un mesaj manual pe WhatsApp.");
        }
      );
    } else {
      alert("Geolocația nu este suportată de acest browser.");
    }
  };

  return (
    <button
      onClick={shareLocation}
      className="bg-zinc-100 text-black px-8 py-5 rounded-xl font-extrabold text-xl flex items-center justify-center gap-3 hover:bg-white transition"
    >
      <MapPin className="h-6 w-6" />
      TRIMITE LOCAȚIA
    </button>
  );
}
