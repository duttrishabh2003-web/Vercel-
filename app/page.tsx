"use client";

import { useState } from "react";
import Preloader from "@/components/Preloader";
import CustomCursor from "@/components/CustomCursor";
import Navbar from "@/components/Navbar";
import ScrollProgress from "@/components/ScrollProgress";
import Hero from "@/components/Hero";
import Place from "@/components/Place";
import LivingInstitution from "@/components/LivingInstitution";
import CommunityGrid from "@/components/CommunityGrid";
import Story from "@/components/Story";
import Events from "@/components/Events";
import Archive from "@/components/Archive";
import MemoryWall from "@/components/MemoryWall";
import Venue from "@/components/Venue";
import People from "@/components/People";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  const [started, setStarted] = useState(false);

  return (
    <>
      {!started && <Preloader onDone={() => setStarted(true)} />}
      {started && <CustomCursor />}
      {started && <Navbar />}
      {started && <ScrollProgress />}
      <main className={`transition-opacity duration-700 ${started ? "opacity-100" : "opacity-0"}`}>
        <Hero />
        <Place />
        <LivingInstitution />
        <CommunityGrid />
        <Story />
        <Events />
        <Archive />
        <MemoryWall />
        <Venue />
        <People />
        <Contact />
        <Footer />
      </main>
    </>
  );
}
