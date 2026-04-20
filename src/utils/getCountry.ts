export async function getCountryCode(): Promise<string | null> {
    try {
      const res = await fetch("https://ipapi.co/json/");
      const data = await res.json();
      return data.country_code || null;
    } catch (err) {
      console.error("GeoIP detection failed:", err);
      return null;
    }
  }
  