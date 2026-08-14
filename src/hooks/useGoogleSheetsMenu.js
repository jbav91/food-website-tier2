import { useState, useEffect } from 'react';
import Papa from 'papaparse';

const SPREADSHEET_ID = '1u7r-FfYghjM59O6uOyfjj7F0phC3D_CgOyN6044p6Cg';

export function useGoogleSheetsMenu() {
  const [menuData, setMenuData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchMenuData = async () => {
      try {
        // Fetch Sections
        const sectionsResponse = await fetch(`https://docs.google.com/spreadsheets/d/${SPREADSHEET_ID}/gviz/tq?tqx=out:csv&sheet=Sections`);
        const sectionsCsv = await sectionsResponse.text();
        const sectionsParsed = Papa.parse(sectionsCsv, { header: true, skipEmptyLines: true }).data;

        // Fetch Menu Items
        const itemsResponse = await fetch(`https://docs.google.com/spreadsheets/d/${SPREADSHEET_ID}/gviz/tq?tqx=out:csv&sheet=Menu`);
        const itemsCsv = await itemsResponse.text();
        const itemsParsed = Papa.parse(itemsCsv, { header: true, skipEmptyLines: true }).data;

        // Transform data to match the app's structure
        const formattedMenu = sectionsParsed
          .map(section => {
            const sectionItems = itemsParsed
              .filter(item => item.Section === section.Item)
              .map(item => ({
                id: item.Item.toLowerCase().replace(/[^a-z0-9]/g, '-'),
                price: parseInt(item.Price),
                translations: {
                  en: { 
                    name: item.Item, 
                    description: item.Description 
                  },
                  hu: { 
                    name: item.Item_HU, 
                    description: item.Description_HU 
                  }
                }
              }));

            return {
              id: section.Item.toLowerCase().replace(/[^a-z0-9]/g, '-'),
              translations: {
                en: { name: section.Item },
                hu: { name: section.HU }
              },
              items: sectionItems
            };
          });

        setMenuData(formattedMenu);
        setLoading(false);
      } catch (err) {
        console.error("Error fetching menu data:", err);
        setError(err.message);
        setLoading(false);
      }
    };

    fetchMenuData();
  }, []);

  return { menuData, loading, error };
}
