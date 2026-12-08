export const ZONES = {
  centre: { name: "Centre", city: "Yaoundé", season: "southern" },
  littoral: { name: "Littoral", city: "Douala", season: "southern" },
  ouest: { name: "Ouest", city: "Bafoussam", season: "western" },
  nord: { name: "Nord", city: "Garoua", season: "northern" },
};

export const DEFAULT_LISTINGS = [
  { id: "sample-1", product: "Maïs jaune", quantity: "10 sacs", price: 15000, location: "Bafoussam", contact: "", owner: "Producteur local" },
  { id: "sample-2", product: "Tomates fraîches", quantity: "5 paniers", price: 8000, location: "Yaoundé", contact: "", owner: "Productrice locale" },
  { id: "sample-3", product: "Manioc", quantity: "À convenir", price: 12000, location: "Douala", contact: "", owner: "Producteur local" },
];

export function assessWeather(temperature, rain) {
  const alerts = [];
  if (temperature >= 35) alerts.push({ level: "warning", title: "Forte chaleur", detail: "Vérifiez l'humidité du sol et évitez les travaux aux heures les plus chaudes." });
  if (temperature <= 10) alerts.push({ level: "warning", title: "Température basse", detail: "Surveillez les cultures sensibles et protégez les jeunes plants." });
  if (rain >= 50) alerts.push({ level: "danger", title: "Fortes pluies", detail: "Vérifiez le drainage et surveillez les zones inondables." });
  if (rain >= 20 && rain < 50) alerts.push({ level: "info", title: "Pluie importante", detail: "Vérifiez les écoulements d'eau autour des cultures." });
  if (alerts.length === 0) alerts.push({ level: "good", title: "Aucun seuil d'alerte dépassé", detail: "Continuez à surveiller les conditions de votre parcelle." });
  return alerts;
}

export function getCalendar(zoneId, month = new Date().getMonth()) {
  const zone = ZONES[zoneId] ?? ZONES.centre;
  const southern = zone.season === "southern";
  const northern = zone.season === "northern";
  const wetMonths = southern ? [2, 3, 4, 8, 9, 10] : northern ? [4, 5, 6, 7, 8] : [2, 3, 4, 5, 6, 7, 8, 9];
  if (wetMonths.includes(month)) {
    return [
      { crop: "Maïs", action: "Préparer les parcelles et semer selon l'arrivée des pluies", icon: "🌽" },
      { crop: "Manioc", action: "Planter des boutures saines et désherber les jeunes plants", icon: "🌱" },
      { crop: "Maraîchage", action: "Surveiller l'excès d'eau et renforcer le drainage", icon: "🥬" },
    ];
  }
  return [
    { crop: "Maïs", action: "Récolter les épis mûrs et stocker au sec", icon: "🌽" },
    { crop: "Manioc", action: "Désherber et surveiller les signes de stress hydrique", icon: "🌱" },
    { crop: "Maraîchage", action: "Planifier l'irrigation et pailler le sol", icon: "🥬" },
  ];
}

export function filterListings(listings, query) {
  const needle = query.trim().toLocaleLowerCase("fr");
  if (!needle) return listings;
  return listings.filter(({ product, location }) => `${product} ${location}`.toLocaleLowerCase("fr").includes(needle));
}

export function inspectLeafPixels(data) {
  if (!data || data.length < 4 || data.length % 4 !== 0) {
    throw new TypeError("Image invalide");
  }
  let green = 0;
  let brown = 0;
  let visible = 0;
  for (let i = 0; i < data.length; i += 4) {
    const [red, greenChannel, blue, alpha] = data.slice(i, i + 4);
    if (alpha < 100) continue;
    visible += 1;
    if (greenChannel > red * 1.15 && greenChannel > blue * 1.05) green += 1;
    if (red > greenChannel * 1.15 && red > blue * 1.1 && greenChannel < 180) brown += 1;
  }
  if (!visible) throw new TypeError("Image vide");
  return { greenRatio: green / visible, brownRatio: brown / visible };
}

export function describeLeafImage(stats, symptom = "") {
  if (symptom === "spots" || stats.brownRatio > 0.18) {
    return { title: "Colorations à observer", detail: "Des zones brunes ou des taches peuvent avoir plusieurs causes. Inspectez les deux faces des feuilles et demandez un avis local." };
  }
  if (symptom === "yellow" || stats.greenRatio < 0.12) {
    return { title: "Vérifiez la vigueur des feuilles", detail: "Une faible proportion de pixels verts peut simplement venir de l'éclairage ou du cadrage. Vérifiez le jaunissement sur la plante." };
  }
  if (symptom === "wilt" || symptom === "holes") {
    return { title: "Symptôme à vérifier sur la parcelle", detail: "Comparez plusieurs plants et inspectez les tiges, les racines et les feuilles avant toute intervention." };
  }
  return { title: "Aucun signe visuel évident", detail: "Une image ne suffit pas à confirmer la santé de la plante. Continuez l'observation de la parcelle." };
}
