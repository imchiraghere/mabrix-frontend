import { City, Country, State } from "country-state-city";
import { DEFAULT_COUNTRY, DEFAULT_PREFERRED_CITY } from "./const";

const COUNTRY_OPTIONS = Country.getAllCountries().map((country) => ({
  name: country.name,
  isoCode: country.isoCode,
}));

const dedupeByName = (items) => {
  const seen = new Set();
  return items.filter((item) => {
    const key = String(item?.name || "").toLowerCase();
    if (!key || seen.has(key)) return false;
    seen.add(key);
    return true;
  });
};

export const findCountryByName = (countryName = DEFAULT_COUNTRY) => {
  const target = String(countryName || "").trim().toLowerCase();
  if (!target) return null;
  return COUNTRY_OPTIONS.find((country) => country.name.toLowerCase() === target) || null;
};

export const getCountryOptions = () => COUNTRY_OPTIONS;

export const getStateOptions = (countryName = DEFAULT_COUNTRY) => {
  const country = findCountryByName(countryName);
  if (!country) return [];

  return dedupeByName(
    State.getStatesOfCountry(country.isoCode).map((state) => ({
      name: state.name,
      isoCode: state.isoCode,
    }))
  );
};

export const getCityOptions = (countryName = DEFAULT_COUNTRY, stateName = "") => {
  const country = findCountryByName(countryName);
  const targetState = String(stateName || "").trim().toLowerCase();
  if (!country || !targetState) return [];

  const matchedState = State.getStatesOfCountry(country.isoCode).find(
    (state) => state.name.toLowerCase() === targetState
  );
  if (!matchedState) return [];

  return dedupeByName(
    City.getCitiesOfState(country.isoCode, matchedState.isoCode).map((city) => ({
      name: city.name,
    }))
  );
};

export const getDefaultCityForState = (countryName = DEFAULT_COUNTRY, stateName = "") => {
  const cities = getCityOptions(countryName, stateName);
  if (cities.length === 0) return "";
  const preferred = cities.find(
    (c) => c.name.toLowerCase() === DEFAULT_PREFERRED_CITY.toLowerCase()
  );
  return preferred ? preferred.name : cities[0].name;
};
