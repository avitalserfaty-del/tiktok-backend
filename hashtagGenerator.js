// hashtagGenerator.js
function generateHashtags(productName) {
  if (!productName) return [];

  const lower = productName.toLowerCase();

  const words = lower
    .replace(/[^\w\s]/g, '') // remove punctuation
    .split(/\s+/)
    .filter(Boolean);

  const brand = words[0]; // assume first word is the brand
  const baseTag = `#${brand}`;
  const fullTag = `#${words.join('')}`; // e.g. #ceravemoisturizingcream

  const genericTags = ['#skincare', '#beauty', '#makeup', '#skincareroutine'];

  const all = new Set([
    baseTag,
    fullTag,
    ...genericTags,
  ]);

  return Array.from(all);
}

module.exports = { generateHashtags };
