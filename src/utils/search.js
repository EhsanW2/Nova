/**
 * Persian & Arabic text normalization + lightweight fuzzy matching
 */
export function normalizeText(str) {
  if (!str) return '';
  return String(str)
    .toLowerCase()
    .replace(/ي/g, 'ی')
    .replace(/ى/g, 'ی')
    .replace(/ك/g, 'ک')
    .replace(/ة/g, 'ه')
    .replace(/[\u200c\u200f]/g, ' ') // zero-width non-joiner / marks
    .replace(/[\u064B-\u065F]/g, '') // Arabic diacritics
    .replace(/[أإآ]/g, 'ا')
    .replace(/\s+/g, ' ')
    .trim();
}

/**
 * Compute bounded Levenshtein distance for simple typo tolerance
 */
function levenshtein(a, b) {
  if (Math.abs(a.length - b.length) > 2) return 99;
  const matrix = Array.from({ length: a.length + 1 }, () => []);
  for (let i = 0; i <= a.length; i += 1) matrix[i][0] = i;
  for (let j = 0; j <= b.length; j += 1) matrix[0][j] = j;
  for (let i = 1; i <= a.length; i += 1) {
    for (let j = 1; j <= b.length; j += 1) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      matrix[i][j] = Math.min(
        matrix[i - 1][j] + 1,
        matrix[i][j - 1] + 1,
        matrix[i - 1][j - 1] + cost
      );
    }
  }
  return matrix[a.length][b.length];
}

/**
 * Score a product against a search query (Persian name, English name, brand, category, tags)
 */
export function scoreProductMatch(product, query, categoryName = '', brandName = '') {
  const q = normalizeText(query);
  if (!q) return 0;

  const fields = [
    { text: normalizeText(product.name), weight: 10 },
    { text: normalizeText(product.englishName), weight: 9 },
    { text: normalizeText(brandName || product.brandSlug), weight: 8 },
    { text: normalizeText(categoryName || product.categorySlug), weight: 6 },
    { text: normalizeText((product.tags || []).join(' ')), weight: 5 },
    { text: normalizeText(product.shortDescription), weight: 3 },
  ];

  let score = 0;
  const tokens = q.split(' ').filter(Boolean);

  for (const field of fields) {
    if (!field.text) continue;
    if (field.text === q) score += field.weight * 5;
    else if (field.text.includes(q)) score += field.weight * 3;
    else {
      // Token & typo-tolerant matching
      const words = field.text.split(' ');
      let tokenHits = 0;
      for (const token of tokens) {
        if (field.text.includes(token)) {
          tokenHits += 1;
        } else if (token.length >= 3) {
          const nearMatch = words.some((w) => levenshtein(w, token) <= (token.length >= 5 ? 2 : 1));
          if (nearMatch) tokenHits += 0.65;
        }
      }
      if (tokenHits > 0) {
        score += field.weight * (tokenHits / tokens.length);
      }
    }
  }

  return score;
}

export function searchProducts(products, query, categoriesMap = {}, brandsMap = {}) {
  const q = normalizeText(query);
  if (!q) return [];
  return products
    .map((product) => ({
      product,
      score: scoreProductMatch(
        product,
        q,
        categoriesMap[product.categorySlug]?.name || '',
        `${brandsMap[product.brandSlug]?.name || ''} ${brandsMap[product.brandSlug]?.englishName || ''}`
      ),
    }))
    .filter((item) => item.score > 0)
    .sort((a, b) => b.score - a.score)
    .map((item) => item.product);
}
