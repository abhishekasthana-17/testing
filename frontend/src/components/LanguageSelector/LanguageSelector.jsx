import React, { useState, useRef, useEffect } from "react";
import styles from "./LanguageSelector.module.css";
import CountrySelect from "../CountrySelect";
import { useLocale } from "../../i18n/LocaleContext";
import { inferLocaleFromCountry } from "../../utils/countryLocaleMap";

export default function LanguageSelector({ initialCountry = "united-states" }) {
  const { locale, setLocale } = useLocale();
  const [country, setCountry] = useState(initialCountry);
  const selectRef = useRef(null);

  const focusSelect = () => {
    try {
      selectRef.current?.focus?.();
    } catch (e) {}
  };

  // Update global locale when country changes
  useEffect(() => {
    const next = inferLocaleFromCountry(country);
    if (next && next !== locale) {
      setLocale(next);
    }
  }, [country]);

  return (
    <div
      className={styles.selector}
      aria-label="Language and country selector"
      role="button"
      tabIndex={0}
      onClick={focusSelect}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          focusSelect();
        }
      }}
    >
      <i className={`fa-solid fa-language ${styles.icon}`} aria-hidden="true"></i>
      <CountrySelect
        ref={selectRef}
        className={styles.selectCompact}
        value={country}
        onChange={setCountry}
        placeholder=""
        showLabel={false}
        isSearchable={false}
        isClearable={false}
        usePortal={true}
        openOnFocus={true}
        locale={locale}
      />
      <i className={`fa-solid fa-chevron-down ${styles.chevron}`} aria-hidden="true"></i>
    </div>
  );
}