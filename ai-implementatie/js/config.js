// Instellingen voor de AI-site. Pas hier je links aan, alle pagina's lezen dit bestand.
window.IBE_CONFIG = {
  // Plak hier je Calendly-link, bijvoorbeeld 'https://calendly.com/ibemotion/kennismaking-ai'.
  // Zolang dit leeg is, opent "Plan je call" WhatsApp met een kort bericht.
  calendly: 'https://calendly.com/ibemotion/30min',
  // De VSL-video. Zet het mp4-bestand in assets/ en vul de naam in, bijv. 'assets/vsl.mp4',
  // of plak een YouTube- of Vimeo-link. Leeg = de nette placeholder.
  vsl: 'assets/vsl-1080-v3.mp4',
  vslMobiel: 'assets/vsl-720-v3.mp4', // kleinere versie voor telefoon en tablet
  vslPoster: 'assets/vsl-poster.jpg', // stilstaand beeld uit de video; assets/vsl-poster-640.jpg is de telefoonversie
  vslThumb: 'zwart', // 'zwart' = zwart vlak met rode afspeelknop als thumbnail; leeg = het stilstaande beeld hierboven
  vslLength: '1:15',
  phone: '06 55 11 60 82',
  tel: '+31655116082',
  wa: '31655116082',
  mail: 'ibemotionmedia@gmail.com',
  callTopic: 'Het gaat over AI-implementatie.',
  callTopicEn: "It's about AI implementation.",
  // Reviews onder "De echte waarde": onder de 6 vaste kaartjes, vanaf 6 rijen die langsschuiven. Leeg = alleen het Google-logo.
  // Plak hier je Google-reviews: { naam: 'Sanne de Vries', bedrijf: 'Interieurzaak, Roermond', sterren: 5, tekst: '...' }
  reviews: [
    { naam: 'Dennis van den Berg', bedrijf: 'Tuinen die verbazen', sterren: 5, tekst: 'Bob heeft voor mij een hele mooie website gebouwd voor mijn hoveniersbedrijf, ook heeft hij me goed op weg geholpen om de bedrijfsvoering mbt facturen, offertes en diverse andere dingen te laten automatiseren waardoor er meer tijd vrij is gekomen voor andere dingen. Ik ben helemaal tevreden met de gang van zaken en de resultaten! 😄' },
    { naam: 'Victor', bedrijf: 'Victors smaakatelier', sterren: 5, tekst: 'Bob heeft mij geweldig in de markt geplaatst en ben hier heel dankbaar voor!' },
    { naam: 'Stephan van Deurse', bedrijf: 'Maatexpress', sterren: 5, tekst: 'Ik was bij het begin een beetje sceptisch, maar hij heeft het wel waar gemaakt. Voor de start de uren inzichtelijk gemaakt waarop bespaard kon worden. Ik had geen idee dat de technologie van nu al zo ver is. Blij dat ik de stap heb genomen. Dit geeft me meer tijd terug voor aande business en minder in de business. Erg tevreden met het resultaat.' },
  ],
  // Prijsopbouw: hoeveel van de 4 plekken voor € 1.500 al vergeven zijn. Bij 4 van de 4 zet je de prijzen een trede op in index.html.
  prijsPlekken: { bezet: 2, totaal: 4 },
};
