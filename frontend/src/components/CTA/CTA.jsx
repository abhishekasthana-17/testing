import React from "react";
import "./CTA.css";
import beamIcon from "../../assets/images/beam_token.png"; // Assuming this icon exists
import { useLocale } from "../../i18n/LocaleContext";

const CTA = ({ theme = "teal" }) => {
  const themeClass = theme === "pink" ? "cta-theme-pink" : "cta-theme-teal";
  const { t } = useLocale();

  const handleButtonClick = () => {
    window.open("https://participate.beamwallet.com/register", "_blank");
  };

  return (
    <div className={`cta-banner ${themeClass}`}>
      <div className="cta-content">
        <span className="cta-text">{t("cta.banner")}</span>
        <button
          className="cta-icon-button"
          aria-label="Participate in public sale"
          onClick={handleButtonClick}
        >
          <img src={beamIcon} alt="Beam Icon" className="cta-icon-image" />
        </button>
        <button className="cta-button" onClick={handleButtonClick}>
          {t("cta.button")}
        </button>
      </div>
    </div>
  );
};

export default CTA;
