import React from "react";

import TeamDetailsHeader from "../components/TeamDetailsHeader";
import TeamMemberDetails from "../components/TeamMemberDetails";
import LatestProjectsSection from "../components/LatestProjectsSection";
import ContactSection from "../components/ContactSection";
import FooterSection from "../components/FooterSection";

const HomePage = () => {
  return (
    <>
      <TeamDetailsHeader />
      <TeamMemberDetails />
      <LatestProjectsSection />
      <ContactSection />
      <FooterSection />
    </>
  );
};

export default HomePage;
