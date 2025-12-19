import React, { forwardRef } from "react";
import Select, { components } from "react-select";
import { countries, getCountries } from "../utils/countries";

const FlagIcon = ({ code }) => {
  const c = (code || "").toLowerCase();
  if (!c) {
    return <span aria-label="no-flag">🌐</span>;
  }
  return <span className={`fi fi-${c}`} aria-label={`flag-${c}`}></span>;
};

const Option = (props) => {
  const { data } = props;
  return (
    <components.Option {...props}>
      <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
        <FlagIcon code={data.code} />
        <span>{data.label}</span>
      </div>
    </components.Option>
  );
};

const SingleValue = (props) => {
  const { data } = props;
  return (
    <components.SingleValue {...props}>
      <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
        <FlagIcon code={data.code} />
        <span>{data.label}</span>
      </div>
    </components.SingleValue>
  );
};

const selectStyles = {
  control: (base, state) => ({
    ...base,
    minHeight: 38,
    boxShadow: state.isFocused ? base.boxShadow : "none",
    borderColor: state.isFocused ? "#2684FF" : base.borderColor,
  }),
  valueContainer: (base) => ({ ...base, padding: "2px 8px" }),
  menuPortal: (base) => ({ ...base, zIndex: 9999 }),
  menu: (base) => ({
    ...base,
    width: "auto",
    minWidth: 220,
  }),
  menuList: (base) => ({
    ...base,
    padding: 8,
    whiteSpace: "nowrap",
  }),
  option: (base, state) => ({
    ...base,
    display: "flex",
    alignItems: "center",
    gap: 8,
  }),
};

const CountrySelect = forwardRef(function CountrySelect({
  value,
  onChange,
  id = "country",
  name = "country",
  placeholder = "Select Country",
  className,
  locale,
  showLabel = true,
  isSearchable = true,
  isClearable = true,
  usePortal = false,
  openOnFocus = false,
}, ref) {
  const resolvedLocale =
    locale || (typeof navigator !== "undefined" ? navigator.language : "en");
  const list = typeof getCountries === "function" ? getCountries(resolvedLocale) : countries;
  const options = list.map((c) => ({
    value: c.value,
    label: c.label,
    code: c.code,
  }));

  const selected = options.find((o) => o.value === value) || null;

  const handleChange = (opt) => {
    onChange?.(opt ? opt.value : "");
  };

  return (
    <Select
      ref={ref}
      inputId={id}
      name={name}
      options={options}
      value={selected}
      onChange={handleChange}
      placeholder={placeholder}
      className={className}
      classNamePrefix="country-select"
      styles={selectStyles}
      openMenuOnFocus={openOnFocus}
      components={{
        Option,
        SingleValue: (props) => {
          const { data } = props;
          return (
            <components.SingleValue {...props}>
              <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                <FlagIcon code={data.code} />
                {showLabel && <span>{data.label}</span>}
              </div>
            </components.SingleValue>
          );
        },
      }}
      isClearable={isClearable}
      isSearchable={isSearchable}
      menuPortalTarget={usePortal && typeof document !== 'undefined' ? document.body : undefined}
      menuPosition={usePortal ? 'fixed' : 'absolute'}
    />
  );
});

export default CountrySelect;