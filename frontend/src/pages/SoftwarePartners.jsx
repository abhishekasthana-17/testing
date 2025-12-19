import React, { useEffect } from "react";
import styles from "./SoftwarePartners.module.css";
import Hero from "../components/Hero";
import heroStyles from "../components/Hero/Hero.module.css";
import Section from "../components/Section/Section";
import PageHelmet from "../components/PageHelmet";
import codingImage from "../assets/images/software.jpg";
import logoBeam from "../assets/images/logo_beam.png";
import software1 from "../assets/images/software1.jpg";
import software2 from "../assets/images/software2.png";
import software3 from "../assets/images/software3.png";
import { FaLaptopCode } from "react-icons/fa";

const pageData = {
  softwarePartners: {
    title: "Software Partners",
    subtitle: "",
    description: (
      <p>
        In the world of digital development, choosing the right tools can be
        the difference between offering more of the same or delivering
        something truly transformative. By becoming a software partner of
        <strong> Beam Wallet</strong>, your company not only becomes part of
        advanced and functional technology — but also gains a new scalable,
        profitable and global business model.
      </p>
    ),
  },
  integration: {
    title: "How does the integration work?",
    features: [
      {
        icon: <FaLaptopCode />,
        description:
          "Integrating Beam Wallet with your billing solution is simple and fast. Our team of experts will work closely with you to ensure an efficient and customized implementation.",
      },
    ],
  },
  contact: {
    subtitle: "Join a Growing Global Ecosystem",
    title: "Contact Us and Discover the Potential",
    email: "partners@beamwallet.com",
  },
};

const SoftwarePartners = () => {
  // Set page title when component mounts
  useEffect(() => {
    document.title = "Software Partners - Beam Wallet";
  }, []);

  return (
    <>
      <PageHelmet
        title="Software Partners - Beam Wallet"
        pageName="software-partners"
      />

      <Hero title="Software Partners" backgroundColor={heroStyles.bgPink} />


      {/* Image section */}
      <div className={styles.imageSection}>
        <div className={styles.imageContainer}>
          <img
            src={codingImage}
            alt="Software Partners banner"
            className={styles.codingImage}
          />
        </div>
      </div>

      {/* Intro content section (below the image) */}
      <Section description={pageData.softwarePartners.description} />

      {/* Integration section */}
      <Section
        title="Simple Integration, Immediate Results"
        description={
          <>
            <p>
              Beam Wallet was developed with an open and modular architecture,
              prepared for quick integration with any type of software:
            </p>
            <ul>
              <li>POS and billing systems</li>
              <li>E-commerce platforms</li>
              <li>Financial management applications or ERPs</li>
              <li>Marketplaces and loyalty apps</li>
              <li>Mobility, health, education or public services solutions</li>
            </ul>
            <p>
              With well-documented APIs, dedicated technical support, and SDKs
              available for different languages, integration can be done in a
              few days without complications.
            </p>
          </>
        }
        align="left"
        image={software1}
        imageAlt="Integration illustration"
        imagePosition="right"
      />

      {/* Value section */}
      <Section
        title="What Does Your Software Gain from Beam Wallet?"
        description={
          <>
            <p>By integrating Beam Wallet, your application or system will immediately offer:</p>
            <ul>
              <li>Instant payments, multi-currency and with full traceability</li>
              <li>
                Cashback, loyalty, and smart balance features, without the need to
                develop them internally
              </li>
              <li>
                Automated customer and transaction management, with maximum security
                and compliance
              </li>
              <li>
                Access to Beam Wallet's international network, which is active in
                dozens of countries
              </li>
              <li>
                And most importantly: your software starts to generate additional
                revenue, with profit sharing based on transactions, activated
                customers or promoted campaigns.
              </li>
            </ul>
          </>
        }
        align="left"
        image={software2}
        imageAlt="Benefits illustration"
        imagePosition="left"
      />

      {/* Expansion section */}
      <Section
        title="Expand Your Geographic Area Without Limits"
        description={
          <>
            <p>
              Many developers face challenges when trying to scale to other
              countries, due to regulatory, banking, or technological differences.
              With Beam Wallet, this barrier disappears.
            </p>
            <p>The platform already operates with local licenses and partnerships, allowing its software to be used by companies and consumers in:</p>
            <ul>
              <li>Europe</li>
              <li>Latin America</li>
              <li>Africa</li>
              <li>Middle East</li>
              <li>Asia</li>
            </ul>
            <p>
              Each new integration can mean dozens or hundreds of new customers —
              in geographies where you’ve never operated before.
            </p>
          </>
        }
        align="left"
      />

      {/* Reseller section */}
      <Section
        title="Market Beam Wallet on Your Network"
        description={
          <>
            <p>
              If in addition to integrating, you want to resell Beam Wallet
              technology to your customer base, you can become an official
              reseller or strategic integrator, with access to:
            </p>
            <ul>
              <li>Custom packages for resale</li>
              <li>Sales support and marketing materials</li>
              <li>Commission on licensing and activation of merchants</li>
              <li>Technical and commercial training for your team</li>
              <li>Participation in regional projects with Beam Wallet</li>
            </ul>
            <p>
              This model is ideal for companies that already have commercial
              networks, customer groups in specific sectors or technological
              influence in a niche market.
            </p>
          </>
        }
        align="left"
        image={software3}
        imageAlt="Reseller model illustration"
        imagePosition="right"
      />

      {/* Beam Token section */}
      <Section
        title="Beam Token: The Connection to the Future"
        description={
          <>
            <p>
              By integrating Beam Wallet, your solution can also benefit from direct
              use of Beam Token, the digital asset that drives the entire platform
              economy:
            </p>
            <ul>
              <li>Allows payments in seconds, with reduced costs</li>
              <li>Can be used as a digital reward integrated into your apps</li>
              <li>Natively supported by all Beam Wallets</li>
              <li>Represents a new layer of value for your software ecosystem</li>
            </ul>
            <p>
              Furthermore, your business can receive compensation and incentives in
              Beam Token, creating a new source of digital revenue with potential
              for appreciation.
            </p>
          </>
        }
        align="left"
      />

      {/* Contact section */}
      <div className={styles.contactSection}>
        <div className={styles.contactContainer}>
          <h3 className={styles.contactSubtitle}>
            {pageData.contact.subtitle}
          </h3>
          <p>
            Become a Beam Wallet Software Partner isn’t just integrating an API —
            it’s being part of a real, active, and continually expanding ecosystem.
            With each new collaboration, everyone wins:
          </p>
          <p>
            The partner develops, sells and grows — the end customer has more
            functionality and efficiency — Beam Wallet strengthens its network and
            global presence.
          </p>
          <p>
            <strong>Contact Us and Discover the Potential:</strong> If you are a
            programmer, software company, solutions integrator or technology
            leader in a region or sector — the opportunity is waiting for you.
          </p>
          <p>
            Send an email to:
            {" "}
            <a href={`mailto:${pageData.contact.email}`} className={styles.link}>
              {pageData.contact.email}
            </a>
          </p>
          <p>
            We will respond with all due attention, respect and enthusiasm to
            collaborate with you.
          </p>
        </div>
      </div>
    </>
  );
};

export default SoftwarePartners;
