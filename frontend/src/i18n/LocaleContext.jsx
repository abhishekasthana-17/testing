import React, { createContext, useContext, useMemo, useCallback, useState, useEffect } from "react";

// Lightweight i18n context with a simple dictionary and t(key) helper
const LocaleContext = createContext({ locale: "en", setLocale: () => {}, t: (k) => k });

// Basic translations for demo. Extend as needed.
const translations = {
  en: {
    "cta.banner": "Participate in the BEAM TOKEN Public-Sale",
    "cta.button": "Click here",
    "home.hero.title": "Shaping the future of Retail",
    "home.hero.description": "Beam's mission is to unite digital payments, consumer experience and retail marketing. To do this, Beam wallet focuses on all the pillars of its innovation strategy, creating an authentic 360º solution adapted to all retail and commerce agents.",
    "home.country.label": "Select your country",
  },
  es: {
    "cta.banner": "Participa en la venta pública del TOKEN BEAM",
    "cta.button": "Haz clic aquí",
    "home.hero.title": "Dando forma al futuro del comercio minorista",
    "home.hero.description": "La misión de Beam es unir los pagos digitales, la experiencia del consumidor y el marketing minorista. Para ello, Beam wallet se enfoca en todos los pilares de su estrategia de innovación, creando una solución auténtica 360º adaptada a todos los agentes del comercio y el retail.",
    "home.country.label": "Selecciona tu país",
  },
  pt: {
    "cta.banner": "Participe da venda pública do TOKEN BEAM",
    "cta.button": "Clique aqui",
    "home.hero.title": "Moldando o futuro do varejo",
    "home.hero.description": "A missão da Beam é unir pagamentos digitais, a experiência do consumidor e o marketing de varejo. Para isso, a Beam wallet foca em todos os pilares de sua estratégia de inovação, criando uma solução 360º autêntica adaptada a todos os agentes do comércio e do varejo.",
    "home.country.label": "Selecione seu país",
  },
  fr: {
    "cta.banner": "Participez à la vente publique du TOKEN BEAM",
    "cta.button": "Cliquez ici",
    "home.hero.title": "Façonner l'avenir du commerce de détail",
    "home.hero.description": "La mission de Beam est d'unir les paiements numériques, l'expérience client et le marketing de détail, en créant une solution 360° authentique adaptée à tous les acteurs du commerce.",
    "home.country.label": "Sélectionnez votre pays",
  },
  de: {
    "cta.banner": "Nehmen Sie am öffentlichen Verkauf des BEAM TOKEN teil",
    "cta.button": "Hier klicken",
    "home.hero.title": "Die Zukunft des Einzelhandels gestalten",
    "home.hero.description": "Beams Mission ist es, digitale Zahlungen, Kundenerlebnis und Retail-Marketing zu vereinen und eine authentische 360°-Lösung für alle Akteure zu schaffen.",
    "home.country.label": "Wählen Sie Ihr Land",
  },
  it: {
    "cta.banner": "Partecipa alla vendita pubblica del TOKEN BEAM",
    "cta.button": "Clicca qui",
    "home.hero.title": "Plasmare il futuro del retail",
    "home.hero.description": "La missione di Beam è unire pagamenti digitali, esperienza del consumatore e marketing retail, creando una soluzione autentica a 360° per tutti gli operatori del commercio.",
    "home.country.label": "Seleziona il tuo paese",
  },
  ar: {
    "cta.banner": "شارك في بيع رمز BEAM العام",
    "cta.button": "اضغط هنا",
    "home.hero.title": "تشكيل مستقبل تجارة التجزئة",
    "home.hero.description": "تتمثل مهمة Beam في توحيد المدفوعات الرقمية وتجربة المستهلك وتسويق التجزئة من خلال حل شامل 360 درجة مناسب لجميع وكلاء التجارة.",
    "home.country.label": "اختر بلدك",
  },
};

export function LocaleProvider({ children, defaultLocale = "en" }) {
  const [locale, setLocale] = useState(() => {
    try {
      return localStorage.getItem("locale") || defaultLocale;
    } catch (e) {
      return defaultLocale;
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem("locale", locale);
    } catch (e) {}
  }, [locale]);

  const t = useCallback((key) => {
    const dict = translations[locale] || translations.en;
    return dict[key] || translations.en[key] || key;
  }, [locale]);

  const value = useMemo(() => ({ locale, setLocale, t }), [locale, setLocale, t]);
  return <LocaleContext.Provider value={value}>{children}</LocaleContext.Provider>;
}

export function useLocale() {
  return useContext(LocaleContext);
}

export const supportedLocales = Object.keys(translations);