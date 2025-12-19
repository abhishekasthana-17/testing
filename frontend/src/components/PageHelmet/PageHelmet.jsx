import React, { useEffect } from "react";

const PageHelmet = ({ title, pageName }) => {
  // Map of page names to their respective banner images
  const pageImageMap = {
    home: "/banner-images/home.jpg",
    about: "/banner-images/about_us.jpg",
    investors: "/banner-images/investors.jpg",
    news: "/banner-images/news.jpg",
    "pay-in-store": "/banner-images/pay_store.jpg",
    "pay-online": "/banner-images/pay_online.jpg",
    "local-store": "/banner-images/local_store.jpg",
    "local-partner": "/banner-images/local_partner.jpg",
    banks: "/banner-images/banks.jpg",
    blog: "/banner-images/blog.jpg",
    careers: "/banner-images/careers.jpg",
    contacts: "/banner-images/contacts.jpg",
    "help-center": "/banner-images/help_center.jpg",
    "online-store": "/banner-images/online_store.jpg",
    "privacy-policy": "/banner-images/privacy_policy.jpg",
    "software-partners": "/banner-images/software_partners.jpg",
    "technology-partners": "/banner-images/technology_partners.jpg",
    "terms-conditions": "/banner-images/terms_conditions.jpg",
    "visionary-developers": "/banner-images/visionary_developerss.jpg",
  };

  // Get the image URL for the current page, or default to the home image
  const imageUrl = pageImageMap[pageName] || pageImageMap.home;

  // Get the full image URL (assuming we're running on a domain)
  const siteUrl = window.location.origin;
  const fullImageUrl = `${siteUrl}${imageUrl}`;

  // Imperatively manage head tags to avoid legacy lifecycles used by react-helmet
  useEffect(() => {
    document.title = title;

    const ensureMeta = (selector, create) => {
      let el = document.head.querySelector(selector);
      if (!el) {
        el = create();
        document.head.appendChild(el);
      }
      return el;
    };

    // Open Graph
    ensureMeta('meta[property="og:type"]', () => {
      const m = document.createElement('meta');
      m.setAttribute('property', 'og:type');
      return m;
    }).setAttribute('content', 'website');

    ensureMeta('meta[property="og:title"]', () => {
      const m = document.createElement('meta');
      m.setAttribute('property', 'og:title');
      return m;
    }).setAttribute('content', title);

    ensureMeta('meta[property="og:image"]', () => {
      const m = document.createElement('meta');
      m.setAttribute('property', 'og:image');
      return m;
    }).setAttribute('content', fullImageUrl);

    // Twitter
    ensureMeta('meta[name="twitter:card"]', () => {
      const m = document.createElement('meta');
      m.setAttribute('name', 'twitter:card');
      return m;
    }).setAttribute('content', 'summary_large_image');

    ensureMeta('meta[name="twitter:title"]', () => {
      const m = document.createElement('meta');
      m.setAttribute('name', 'twitter:title');
      return m;
    }).setAttribute('content', title);

    ensureMeta('meta[name="twitter:image"]', () => {
      const m = document.createElement('meta');
      m.setAttribute('name', 'twitter:image');
      return m;
    }).setAttribute('content', fullImageUrl);
  }, [title, fullImageUrl]);

  return null;
};

export default PageHelmet;
