// Utility to fetch EXACT official images using Wikipedia API.
// We avoid generic placeholders and use Wikipedia to get the real encyclopedic photo of the monument/place.
// The caching is in-memory so during a session, we never hit the API twice for the same place.

const imageCache: Record<string, string> = {};

// A clean "No Image Available" grey placeholder with a subtle travel icon
// Generated via standard placeholder service to maintain a professional look when no official image exists
const NO_IMAGE_AVAILABLE = 'https://placehold.co/800x600/e2e8f0/475569?text=No+Official+Image'; 

export const getOfficialLocationImage = async (locationName: string | undefined): Promise<string> => {
  if (!locationName) return NO_IMAGE_AVAILABLE;
  
  const cleanName = locationName.trim();
  const cacheKey = cleanName.toLowerCase();
  
  if (imageCache[cacheKey]) {
    return imageCache[cacheKey];
  }

  try {
    // Step 1: OpenSearch API to get the exact Wikipedia page title
    const searchUrl = `https://en.wikipedia.org/w/api.php?action=opensearch&search=${encodeURIComponent(cleanName)}&limit=1&namespace=0&format=json`;
    const searchResponse = await fetch(searchUrl);
    const searchData = await searchResponse.json();
    
    // searchData[1] contains the array of matching titles
    if (!searchData || !searchData[1] || searchData[1].length === 0) {
      imageCache[cacheKey] = NO_IMAGE_AVAILABLE;
      return NO_IMAGE_AVAILABLE;
    }

    const exactTitle = searchData[1][0];

    // Step 2: PageImages API to get the high-res thumbnail of the official page image
    const imageUrl = `https://en.wikipedia.org/w/api.php?action=query&prop=pageimages&titles=${encodeURIComponent(exactTitle)}&pithumbsize=800&format=json`;
    const imageResponse = await fetch(imageUrl);
    const imageData = await imageResponse.json();

    const pages = imageData.query?.pages;
    if (pages) {
      const pageId = Object.keys(pages)[0];
      const thumbnail = pages[pageId]?.thumbnail?.source;
      
      if (thumbnail) {
        imageCache[cacheKey] = thumbnail;
        return thumbnail;
      }
    }

    // Fallback if the Wikipedia page exists but has no image
    imageCache[cacheKey] = NO_IMAGE_AVAILABLE;
    return NO_IMAGE_AVAILABLE;
  } catch (error) {
    // Suppress noisy JSON parse errors if Wikipedia API rate limits or returns HTML instead of JSON
    return NO_IMAGE_AVAILABLE;
  }
};
