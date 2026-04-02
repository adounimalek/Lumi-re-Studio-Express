// server.js
const express = require("express");
const path = require("path");

const app = express();
const PORT = 5000;

// ─── Configuration EJS ─────────────────────────────
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

// ─── Fichiers statiques ─────────────────────────────
app.use("/public", express.static(path.join(__dirname, "public")));

// ─── Middleware pour vérifier les heures ─────────────
app.use((req, res, next) => {
  const now = new Date();
  const day = now.getDay();   // 0 = Dimanche, 6 = Samedi
  const hour = now.getHours();

  const isWeekday = day >= 1 && day <= 5;
  const isWorkingHour = hour >= 9 && hour < 17;

  res.locals.isClosed = !(isWeekday && isWorkingHour); // true si site fermé
  const dayNames = ["Dimanche", "Lundi", "Mardi", "Mercredi", "Jeudi", "Vendredi", "Samedi"];
  res.locals.currentDay = dayNames[day];
  res.locals.currentHour = hour;
  res.locals.currentMinute = String(now.getMinutes()).padStart(2, "0");

  next();
});

// ─── Routes ─────────────────────────────
app.get("/", (req, res) => res.render("index"));
app.get("/services", (req, res) => res.render("services"));
app.get("/contact", (req, res) => res.render("contact"));

// ─── Page 404 ─────────────────────────────
app.use((req, res) => {
  res.status(404).render("404");
});

// ─── Démarrage du serveur ─────────────────────────────
app.listen(PORT, () => {
  console.log(`✅ Serveur démarré sur http://localhost:${PORT}`);
  console.log(`⏰ Banner de fermeture activé en dehors de 9h-17h Lun-Ven`);
});