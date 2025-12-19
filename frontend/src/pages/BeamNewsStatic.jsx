import React, { useEffect } from "react";
import PageHelmet from "../components/PageHelmet/PageHelmet";
import news1 from "../assets/images/news1.jpg";
import news2 from "../assets/images/news2.jpg";
import news3 from "../assets/images/news3.jpg";
import news4 from "../assets/images/news4.jpg";
import news5 from "../assets/images/news5.jpg";

const BeamNewsStatic = () => {
  useEffect(() => {
    document.title = "Beam Wallet News - Latest Updates";
  }, []);

  // Simple two-column row layout with image aligned on the right
  const rowStyle = {
    display: "flex",
    alignItems: "flex-start",
    gap: "32px",
  };
  const colTextStyle = { flex: 1, fontSize: "15px", lineHeight: 1.6 };
  const colImageStyle = { width: "360px", textAlign: "right" };
  const imgStyle = {
    width: "100%",
    height: "220px",
    objectFit: "cover",
    borderRadius: "4px",
    boxShadow: "0 1px 3px rgba(0,0,0,0.12)",
    margin: "8px 0",
    display: "block",
  };

  return (
    <>
      <PageHelmet
        title="Beam Wallet News - Latest Updates"
        pageName="news"
      />
      <div style={{ maxWidth: 960, margin: "0 auto", padding: "2rem" }}>
        

        {/* Section 1: Middle East Economy */}
        <section style={{ marginBottom: "2rem" }}>
          <div style={rowStyle}>
            <div style={colTextStyle}>
              <h2 style={{ marginBottom: "0.5rem", color: "#ff2069", fontWeight: "normal", fontSize: "18px" }}>Midle East Economy</h2>
              <p>
                Beam Wallet has earned the recognition of being the fifth most promising
                startup in Europe. The digital wallet leverages Near-Field Communication
                (NFC), a short-range wireless connectivity technology, to facilitate
                payments. After you’ve linked your credit card to the app, you can access
                a range of services. These include mobile recharges and DTH subscriptions.
                In 2016, it became the first digital wallet in the UAE to enable users to
                pay for fuel.
              </p>
              <p>
                <a
                  href="https://economymiddleeast.com/top-e-wallets-in-uae/"
                  target="_blank"
                  rel="noreferrer"
                  style={{ textDecoration: "underline" }}
                >
                  Read Full Article
                </a>
              </p>
            </div>
            <div style={colImageStyle}>
              <img src={news1} alt="News 1" style={imgStyle} />
            </div>
          </div>
        </section>

        {/* Section 2: CNBC */}
        <section style={{ marginBottom: "2rem" }}>
          <div style={rowStyle}>
            <div style={colTextStyle}>
              <h2 style={{ marginBottom: "0.5rem", color: "#ff2069", fontWeight: "normal", fontSize: "18px" }}>CNBC</h2>
              <p style={{ fontWeight: 600 }}>
                Dubai-based mobile payments provider Beam goes global after major retail acquisition
              </p>
              <p>
                Beam says it has amassed around 1 million users since launching in the UAE in 2012.
                It now plans to expand further into the Middle East and into Europe, starting operations
                in Belgium, the Netherlands, Luxembourg, Portugal, Ukraine, Azerbaijan and Uzbekistan in
                the next six months. The firm already has a foothold in Australia and Sweden.
              </p>
              <p>
                “There has not been a strategic direction in terms of this market or that market — these are
                discussions that people have come to us and said, we’re interested in what you have done and
                why can’t we work together,”
              </p>
              <p>
                <a href="https://www.cnbc.com/2018/12/06/dubai-based-mobile-payments-provider-beam-goes-global-after-major-retail-acquisition.html" style={{ textDecoration: "underline" }}>Read More</a>
              </p>
            </div>
            <div style={colImageStyle}>
              <img src={news2} alt="News 2" style={imgStyle} />
            </div>
          </div>
        </section>

        {/* Section 3: Fintechnews Middle East */}
        <section style={{ marginBottom: "2rem" }}>
          <div style={rowStyle}>
            <div style={colTextStyle}>
              <h2 style={{ marginBottom: "0.5rem", color: "#ff2069", fontWeight: "normal", fontSize: "18px" }}>Fintechnews Middle East</h2>
              <p>
                BEAM is an innovative payments and marketing system developed from Blockchain
                technology for supporting advanced solutions for commercial and services retail
                business through smart contracts with Merchants. It was ranked in 5 place among
                the top 50 most promising start ups in Europe in Financial IT Pathfinder for 2016/17.
              </p>
              <p>
                <a href="https://fintechnews.ae/list-fintech-startup-uae-fintech-companies-dubai-abu-dhabi-directory/fintech/beam/" style={{ textDecoration: "underline" }}>Read More</a>
              </p>
            </div>
            <div style={colImageStyle}>
              <img src={news3} alt="News 3" style={imgStyle} />
            </div>
          </div>
        </section>

        {/* Section 4: Menabytes */}
        <section style={{ marginBottom: "2rem" }}>
          <div style={rowStyle}>
            <div style={colTextStyle}>
              <h2 style={{ marginBottom: "0.5rem", color: "#ff2069", fontWeight: "normal", fontSize: "18px" }}>Menabytes</h2>
              <p style={{ fontWeight: 600 }}>Majid Al Futtaim acquires UAE-based mobile wallet Beam</p>
              <p>
                Dubai-based Majid Al Futtaim, a regional conglomerate that owns and operates shopping malls,
                hotels, and many other businesses across Middle East (and beyond) has acquired UAE-based mobile
                wallet Beam, MAF’s CEO Alain Bejjani announced on LinkedIn post today.
              </p>
              <p>
                The company in a statement said that the acquisition grants Majid Al Futtaim ownership of Beam’s
                IP rights, branding, and e-wallet services across the region. The financial details of deal were
                not disclosed.
              </p>
              <p>
                <a href="https://www.menabytes.com/majid-al-futtaim-beam/" style={{ textDecoration: "underline" }}>Read More</a>
              </p>
            </div>
            <div style={colImageStyle}>
              <img src={news4} alt="News 4" style={imgStyle} />
            </div>
          </div>
        </section>

        {/* Section 5: Khaleej Times */}
        <section style={{ marginBottom: "2rem" }}>
          <div style={rowStyle}>
            <div style={colTextStyle}>
              <h2 style={{ marginBottom: "0.5rem", color: "#ff2069", fontWeight: "normal", fontSize: "18px" }}>Khaleej Times</h2>
              <p>
                The Beam Wallet App is compatible with Android and iOS devices and is used by more than
                150,000 users to pay at over 2,000 outlets in the UAE.
              </p>
              <p>
                Embracing a smarter way to shop, award winning jewellery retailer and the only World Diamond
                Mark certified retailer in the GCC, Pure Gold Jewellers announces a partnership with Beam Wallet,
                world-class mobile commerce and rewards platform, to deliver revolutionary retail shopping experience
                to customers.
              </p>
              <p>
                “Consumers in the UAE are bidding adieu to cash or plastic money and welcoming a smarter way to shop
                with the innovative mobile app, 'Beam Wallet',” as stated by Karim Merchant, CEO & MD of Pure Gold Jewellers
              </p>
              <p>
                <a href="https://www.khaleejtimes.com/business/pure-gold-beam-wallet-tie-up-for-easy-payment" style={{ textDecoration: "underline" }}>Read More</a>
              </p>
            </div>
            <div style={colImageStyle}>
              <img src={news5} alt="News 5" style={imgStyle} />
            </div>
          </div>
        </section>

        

       
      </div>
    </>
  );
};

export default BeamNewsStatic;