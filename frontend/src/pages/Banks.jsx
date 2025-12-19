import React, { useEffect } from "react";
import styles from "./Banks.module.css";
import Hero from "../components/Hero/Hero";
import heroStyles from "../components/Hero/Hero.module.css";
import PageHelmet from "../components/PageHelmet";

const Banks = () => {
  // Set page title when component mounts
  useEffect(() => {
    document.title =
      "Beam Wallet & Banks: Together, We Build the Present and Future of Financial Efficiency";
  }, []);

  const pageTitle =
    "Beam Wallet & Banks: Together, We Build the Present and Future of Financial Efficiency";

  return (
    <>
      <PageHelmet title={pageTitle} pageName="banks" />

      <Hero
        title={pageTitle}
        backgroundColor={heroStyles.bgPink}
        // description={
        //   "Beam Wallet collaborates with banks to deliver instant, secure, multi-currency digital operations worldwide."
        // }
      />

      <div className={styles.banksContainer}>
        {/* Intro */}
        <section style={{ marginBottom: "50px" }}>
          <div className={styles.subtitle}>BEAM WALLET & BANKS</div>
          <h1 className={styles.title}>{pageTitle}</h1>
          <div className={styles.sectionDescription}>
            <p>
              The financial sector is evolving at an unprecedented pace. The
              digitalization of transactions, the demand for instant payments,
              and the growing need for interoperable solutions are today’s
              concrete challenges — and, at the same time, unique opportunities
              for banks that want to be among the leaders of the next generation
              of financial services.
            </p>
            <p>
              Beam Wallet was created to offer a complete platform that respects
              the role of banks and works side-by-side with financial
              institutions worldwide. We believe the future is not built alone,
              but through real partnerships, with shared goals and mutual
              respect.
            </p>
          </div>
        </section>

        {/* International Transfers in Seconds */}
        <section style={{ marginBottom: "50px" }}>
          <h2 className={styles.title}>
            🚀 International Transfers in Seconds — With Strategic Banking Collaboration
          </h2>
          <div className={styles.sectionDescription}>
            <p>
              At Beam Wallet, we can process international transfers in seconds — not only because we
              use advanced technology, but because we collaborate with a network of banking institutions
              and licensed partners in multiple jurisdictions.
            </p>
            <p>
              Not every bank has, or needs to have, licenses in every country — and this is exactly where
              Beam Wallet builds efficient, secure, and compliant bridges between distinct financial systems.
            </p>
            <p>This collaboration enables your bank to:</p>
            <ul>
              <li>Become an entry and exit point for funds in local currency</li>
              <li>
                Benefit from an already operational network that meets both local and international
                regulatory requirements
              </li>
              <li>Integrate technically with ease, delivering digital value to your clients</li>
              <li>
                Diversify revenue and expand your international presence without building new systems or
                structures
              </li>
            </ul>
          </div>
        </section>

        {/* Open, Collaborative, and Secure Infrastructure */}
        <section style={{ marginBottom: "50px" }}>
          <h2 className={styles.title}>🌐 Open, Collaborative, and Secure Infrastructure</h2>
          <div className={styles.sectionDescription}>
            <p>Beam Wallet was designed to accelerate banking capabilities — not to replace them.</p>
            <p>
              Thanks to our private blockchain architecture and modular infrastructure, your institution can:
            </p>
            <ul>
              <li>Reduce operational costs through instant, secure digital settlement</li>
              <li>Offer multi-currency payments in seconds, with full traceability and transparency</li>
              <li>Deliver more value to customers with features such as cashback and smart balance management</li>
              <li>Operate globally with Beam partners in regions where the bank may not have a direct presence</li>
            </ul>
            <p>
              All of this is done together, with full respect for the bank’s internal structures, risk policies,
              and institutional vision.
            </p>
          </div>
        </section>

        {/* Technical, Institutional, and Forward-Looking Collaboration */}
        <section style={{ marginBottom: "50px" }}>
          <h2 className={styles.title}>
            🌍 A Technical, Institutional, and Forward-Looking Collaboration
          </h2>
          <div className={styles.sectionDescription}>
            <p>
              Beam Wallet is currently working with banking institutions across various regions of the world, always
              with a clear commitment: no bank should face digitalization alone, and no technology should operate
              outside the traditional financial system.
            </p>
            <p>This collaboration ensures:</p>
            <ul>
              <li>
                Strict compliance with local and international regulations (PSD2, GDPR, AML/KYC, PCI DSS)
              </li>
              <li>Complementing the bank’s operations with proven technology</li>
              <li>Offering new service and loyalty models without high development costs</li>
              <li>
                Strengthening the bank’s institutional image with customers and international partners
              </li>
            </ul>
          </div>
        </section>

        {/* Beam Wallet Adapts */}
        <section className={styles.banksSection}>
          <h2 className={styles.title}>🤝 Beam Wallet Adapts to the Bank — Not the Other Way Around</h2>
          <div className={styles.sectionDescription}>
            <p>
              Beam Wallet’s proposal is clear: we adapt to the reality of each banking partner, respecting its
              priorities, infrastructure, regulators, and objectives.
            </p>
            <p>
              This is not about “joining” a network — it’s about building technological bridges where it makes sense,
              creating mutual benefits:
            </p>
            <ul>
              <li>The bank retains the client relationship and service control</li>
              <li>Beam Wallet provides technology, speed, and features that add value</li>
              <li>The end user enjoys a modern, intuitive, and rewarding experience</li>
            </ul>
            <p>
              The natural result: the bank increases its international transaction volume and attracts new customers
              who value complete, integrated digital solutions.
            </p>
            <p>
              By enabling multi-currency operations, transfers in seconds, and modern features that meet the demands
              of the global market, Beam Wallet becomes a strategic ally for institutions that want to grow with
              responsibility and vision.
            </p>
          </div>
        </section>

        {/* Contact & Partnership Opportunities */}
        <section className={styles.contactSection}>
          <div className={styles.contactInfo}>
            <div className={styles.subtitle}>CONTACT & PARTNERSHIP OPPORTUNITIES</div>
            <h2 className={styles.contactTitle}>Speak with us</h2>
            <p className={styles.sectionDescription}>
              No commitments — just a willingness to explore practical and effective ways to collaborate.
            </p>
            <a href="mailto:banks@beamwallet.com" className={styles.contactButton}>
              banks@beamwallet.com
            </a>
            <p className={styles.sectionDescription} style={{ marginTop: "20px" }}>
              We will respond with complete confidentiality, respect, and a focus on achieving mutual results.
            </p>
          </div>
        </section>
      </div>
    </>
  );
};

export default Banks;
