import React, { useState, useEffect } from "react";
import Hero from "../components/Hero/Hero";
import styles from "./MobileDeveloper.module.css";

const DiscoverFuture = () => {
  // Set page title when component mounts
  useEffect(() => {
    document.title = "Discover Your Future With Beam Wallet - Beam Wallet";
  }, []);

  return (
    <>
      <Hero
        category="Careers"
        title="Discover Your Best Future With Beam Wallet"
      />

      <div className={styles.container}>
        <div className={styles.section}>
          <div className={styles.sectionTitle}>
            <h2>Discover Your Best Future With Beam Wallet</h2>
            <p>
              Beam Wallet is opening doors to a world of possibilities and invites
              people from all over the globe to join our global team. Regardless
              of your age, color, gender, or background – what truly matters is
              that you are human and ready to make a difference. Here, we value
              who you are and your unique abilities.
            </p>
          </div>
        </div>

        <div className={styles.section}>
          <h2>Why Work with Beam Wallet?</h2>
          <p>
            Our philosophy is simple: we believe work should adapt to your life,
            not the other way around. With Beam Wallet, you have the freedom to
            work at your own pace, whenever it suits you, without unnecessary
            pressures. Whether you want to dedicate a few hours a week or dive
            headfirst into new challenges, the choice is yours. And the best
            part? You earn based on your effort, with guaranteed money always in
            your wallet.
          </p>
        </div>

        <div className={styles.section}>
          <h2>What Are We Looking For?</h2>
          <p>
            We're searching for individuals with diverse characteristics and
            skills. Beam Wallet values diversity and understands that each
            person brings a unique and valuable perspective. Whether you're
            highly communicative, analytical, or creative, there's a place for
            you here. Your life experiences, skills, and passions can find
            meaningful purpose with us.
          </p>
        </div>

        <div className={styles.section}>
          <h2>What Do You Get in Return?</h2>
          <p className={styles.skillList}>
            <strong>Total Flexibility:</strong> Work from anywhere, anytime.
            <br />
            <strong>Attractive Earnings:</strong> Earn in proportion to your
            effort and dedication, with fast and guaranteed payments.
            <br />
            <strong>Personal and Professional Growth:</strong> Be part of a
            company at the forefront of innovation and seize real development
            opportunities.
            <br />
            <strong>Global Community:</strong> Join an international network of
            passionate and inspiring colleagues.
            <br />
            <strong>Financial Independence:</strong> Beam Wallet isn't just a
            job opportunity; it's a path to achieving your financial freedom.
          </p>
        </div>

        <div className={styles.section}>
          <h2>What Do You Need to Bring?</h2>
          <p className={styles.skillList}>
            <strong>Proactivity and a Will to Grow:</strong> We're looking for
            individuals who see the future as an open field of opportunities.
            <br />
            <strong>Commitment to Excellence:</strong> Beam Wallet's success
            depends on the dedication of our team.
            <br />
            <strong>Humanity and Empathy:</strong> The world needs people who
            understand that at the core of every innovation are human
            connections.
          </p>
        </div>

        <div className={styles.section}>
          <h2>A Job That Makes a Difference</h2>
          <p>
            At Beam Wallet, you won't just be working; you'll be part of a
            global transformation. Every effort you make contributes to making
            the business world more efficient, fair, and innovative. Your impact
            will be felt by merchants, consumers, and entire communities.
          </p>
        </div>

        <div className={styles.section}>
          <h2>Be the Protagonist of Your Future</h2>
          <p>
            If you're interested in living an independent life, with money
            always at your fingertips and the freedom to shape your own path,
            sign up now to schedule your online appointment for a brighter
            future. Don't miss the chance to transform your life with Beam
            Wallet!
          </p>
        </div>

        <div className={styles.section}>
          <a className={styles.applyNowBtn} href={`/careers/apply?position=${encodeURIComponent('Discover Your Best Future With Beam Wallet')}`} target="_blank" rel="noopener noreferrer">Apply Now</a>
        </div>

        <div className={styles.section}>
          <p className={styles.jobDetails}>
            <strong>Job Type:</strong> Full Time
            <br />
            <strong>Job Location:</strong> Worldwide — work from anywhere.
            <br />
            <strong>Department:</strong> Various
          </p>
        </div>
      </div>
    </>
  );
};

export default DiscoverFuture;
