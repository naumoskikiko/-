
// Transliteration utility for Macedonian Cyrillic ↔ Latin conversion
export const cyrillicToLatinMap: Record<string, string> = {
  'а': 'a', 'б': 'b', 'в': 'v', 'г': 'g', 'д': 'd', 'ѓ': 'gj',
  'е': 'e', 'ж': 'zh', 'з': 'z', 'ѕ': 'dz', 'и': 'i', 'ј': 'j',
  'к': 'k', 'л': 'l', 'љ': 'lj', 'м': 'm', 'н': 'n', 'њ': 'nj',
  'о': 'o', 'п': 'p', 'р': 'r', 'с': 's', 'т': 't', 'ќ': 'kj',
  'у': 'u', 'ф': 'f', 'х': 'h', 'ц': 'c', 'ч': 'ch', 'џ': 'dzh',
  'ш': 'sh'
};

export const latinToCyrillicMap: Record<string, string> = Object.fromEntries(
  Object.entries(cyrillicToLatinMap).map(([cyrillic, latin]) => [latin, cyrillic])
);

// Category mappings with multiple Latin variations
export const categoryMappings = {
  'Почетна': ['pochetna', 'pocetna', 'početna', 'home'],
  'Цевки': ['cevki', 'tsevki', 'pipes'],
  'Фитинзи': ['fitinzi', 'fittings'],
  'Славини': ['slavini', 'faucets'],
  'Бојлери': ['bojleri', 'boilers', 'water-heaters'],
  'Санитарија': ['sanitarija', 'sanitary', 'sanitary-ware'],
  'Плочки и Ламинати': ['plocki', 'plochki', 'pločki', 'tiles', 'laminati', 'laminates', 'tiles-laminates'],
  'Додатоци': ['dodatoci', 'dodatozi', 'dodaci', 'accessories']
};

// Enhanced transliteration function
export const transliterateToCyrillic = (text: string): string => {
  let result = text.toLowerCase();
  
  // Handle multi-character combinations first
  const multiCharMap: Record<string, string> = {
    'dzh': 'џ', 'dz': 'ѕ', 'gj': 'ѓ', 'kj': 'ќ', 'lj': 'љ', 'nj': 'њ',
    'zh': 'ж', 'ch': 'ч', 'sh': 'ш'
  };
  
  for (const [latin, cyrillic] of Object.entries(multiCharMap)) {
    result = result.replace(new RegExp(latin, 'g'), cyrillic);
  }
  
  // Handle single characters
  for (const [latin, cyrillic] of Object.entries(latinToCyrillicMap)) {
    if (!['dzh', 'dz', 'gj', 'kj', 'lj', 'nj', 'zh', 'ch', 'sh'].includes(latin)) {
      result = result.replace(new RegExp(latin, 'g'), cyrillic);
    }
  }
  
  return result;
};

// Function to find matching category
export const findMatchingCategory = (query: string, categories: any[]): any | null => {
  const lowerQuery = query.toLowerCase().trim();
  
  // Direct Cyrillic match
  const directMatch = categories.find(cat => 
    cat.name.toLowerCase().includes(lowerQuery) || 
    (cat.nameEn && cat.nameEn.toLowerCase().includes(lowerQuery))
  );
  
  if (directMatch) return directMatch;
  
  // Check category mappings for Latin input
  for (const [cyrillicName, latinVariations] of Object.entries(categoryMappings)) {
    if (latinVariations.some(variation => 
      variation.toLowerCase().includes(lowerQuery) || 
      lowerQuery.includes(variation.toLowerCase())
    )) {
      const matchedCategory = categories.find(cat => cat.name === cyrillicName);
      if (matchedCategory) return matchedCategory;
    }
  }
  
  // Try transliteration
  const transliteratedQuery = transliterateToCyrillic(lowerQuery);
  const transliteratedMatch = categories.find(cat => 
    cat.name.toLowerCase().includes(transliteratedQuery)
  );
  
  return transliteratedMatch || null;
};

// Function to get search suggestions
export const getSearchSuggestions = (query: string, categories: any[]): string[] => {
  if (!query || query.length < 2) return [];
  
  const suggestions: string[] = [];
  const lowerQuery = query.toLowerCase();
  
  // Add Cyrillic category names that match
  categories.forEach(cat => {
    if (cat.name.toLowerCase().includes(lowerQuery)) {
      suggestions.push(cat.name);
    }
  });
  
  // Add matching categories based on Latin input
  for (const [cyrillicName, latinVariations] of Object.entries(categoryMappings)) {
    if (latinVariations.some(variation => 
      variation.toLowerCase().startsWith(lowerQuery) ||
      lowerQuery.startsWith(variation.toLowerCase().substring(0, 3))
    )) {
      if (!suggestions.includes(cyrillicName)) {
        suggestions.push(cyrillicName);
      }
    }
  }
  
  return suggestions.slice(0, 5); // Limit to 5 suggestions
};
