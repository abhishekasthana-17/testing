import React, { useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import CareerApplicationForm from "../components/CareerApplicationForm/CareerApplicationForm";
import PageHelmet from "../components/PageHelmet/PageHelmet";
import styles from "./CareerApplicationPage.module.css";
import Hero from "../components/Hero/Hero";
import Section from "../components/Section/Section";

const pageData = {
  section1: {
    title: "Interested in working at Beam?",
    subtitle: "BECOME ONE OF US",
    description:
      "We are always looking for the best talent in programming, design, marketing, business development, among others…",
  },
};

const CareerApplicationPage = () => {
  const [searchParams] = useSearchParams();
  const selectedPosition = searchParams.get("position") || "";

  useEffect(() => {
    document.title = "Career Application - Beam Wallet";
  }, []);

  return (
    <>
      <PageHelmet
        title="Career Application - Beam Wallet"
        description="Apply for a career position at Beam Wallet. Join our innovative team and help shape the future of digital payments."
        keywords="careers, jobs, beam wallet, application, employment, team"
      />

      <Hero title="Careers Application" backgroundColor={styles.pinkBackground} />
      <Section
        title={pageData.section1.title}
        subtitle={pageData.section1.subtitle}
        description={pageData.section1.description}
      />

      <div className={styles.pageContainer}>
        <CareerApplicationForm selectedPosition={selectedPosition} />
      </div>
    </>
  );
};

export default CareerApplicationPage;