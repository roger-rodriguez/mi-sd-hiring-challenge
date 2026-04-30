export function formatLocation(geo) {
  const { city, regionCode, region } = geo ?? {};
  const state = regionCode || region;

  if (!city) return "Unknown location";
  return state ? `${city}, ${state}` : city;
}
