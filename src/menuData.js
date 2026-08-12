export const menuData = [
  {
    id: 'coffee',
    translations: {
      en: { name: "Coffee" },
      hu: { name: "Kávé" }
    },
    items: [
      {
        id: 'espresso',
        price: 1090,
        translations: {
          en: { name: "Espresso", description: "Rich and bold single shot." },
          hu: { name: "Eszpresszó", description: "Gazdag és merész szimpla adag." }
        }
      },
      {
        id: 'latte',
        price: 1590,
        translations: {
          en: { name: "Latte", description: "Smooth espresso with steamed milk." },
          hu: { name: "Latte", description: "Lágy eszpresszó gőzölt tejjel." }
        }
      }
    ]
  },
  {
    id: 'pastries',
    translations: {
      en: { name: "Pastries" },
      hu: { name: "Péksütemények" }
    },
    items: [
      {
        id: 'croissant',
        price: 1990,
        translations: {
          en: { name: "Croissant", description: "Flaky, buttery French pastry." },
          hu: { name: "Croissant", description: "Vajas, omlós francia péksütemény." }
        }
      }
    ]
  }
];
