import { useEffect, useState, useTransition } from "react";
import { getCountryData } from "../API/PostApi";
// import { Loader } from "../components/UI/Loader";
import { CountryCard } from "../components/Layout/CountryCard";
import { SearchFilter } from "../components/UI/SearchFilter";

export const Country = () => {
  const [isPending, startTransition] = useTransition();
  const [countries, setCountries] = useState([]);
  const [showLoader, setShowLoader] = useState(true);

  const [search, setSearch] = useState();
  const [filter, setFilter] = useState("All");
  useEffect(() => {
    startTransition(async () => {
      const res = await getCountryData();
      setCountries(res.data);
      // loader thoda aur visible rahe (4 sec total)
      setTimeout(() => {
        setShowLoader(false);
      }, 3500);
    });
  }, []);

  if (isPending || showLoader) {
    return (
      <div className="loader-container">
        <div className="loader"></div>
      </div>
    );
  }
  const searchCountry = (country) => {
    if (search) {
      return country.name.common.toLowerCase().includes(search.toLowerCase());
    }
    return country;
  };
  const filterRegion = (country) => {
    if (filter === "All") return country;
    return country.region === filter;
  };
  const filterCountries = countries.filter(
    (country) => searchCountry(country) && filterRegion(country)
  );
  return (
    <section className="country-section">
      <SearchFilter
        search={search}
        setSearch={setSearch}
        filter={filter}
        setFilter={setFilter}
        countries={countries}
        setCountries={setCountries}
      />

      <ul className="grid grid-four-cols">
        {filterCountries.map((curCountry, index) => {
          return <CountryCard country={curCountry} key={index} />;
        })}
      </ul>
    </section>
  );
};
