import React, { useEffect, useState, useRef } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import { Button } from "@mantine/core";
import StatusList from "../Claim/StatusList";
import ActionsTab from "../Tabs/ActionsTab";
import SubletsTab from "../Tabs/SubletsTab";
import ServicesTab from "../Tabs/ServicesTab";
import TotalsTab from "../Tabs/TotalsTab";
import OtherTab from "../Tabs/OtherTab";
import PaymentPage from "../PaymentPage";

export default function MainLayout() {
  const [showPaymentModal, setShowPaymentModal] = useState(false);
  const sections = [
    { id: "actions", label: "Actions" },
    { id: "sublets", label: "Sublets" },
    { id: "services", label: "Services" },
    { id: "totals", label: "Totals" },
    { id: "other", label: "Other" },
  ];

  const sectionRefs = useRef([]);
  const [activeSection, setActiveSection] = useState("actions");
  const [showButton, setShowButton] = useState(false);

  useEffect(() => {
    AOS.init({ duration: 10, easing: "ease-in-out" });

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveSection(entry.target.id);
        });
      },
      { root: null, rootMargin: "-50% 0px -50% 0px", threshold: 0 }
    );

    sectionRefs.current.forEach((ref) => {
      if (ref) observer.observe(ref);
    });

    const handleScroll = () => {
      setShowButton(window.scrollY > 100);
    };

    window.addEventListener("scroll", handleScroll);
    return () => {
      sectionRefs.current.forEach((ref) => {
        if (ref) observer.unobserve(ref);
      });
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const scrollToSection = (id) => {
    const element = sectionRefs.current.find((ref) => ref.id === id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <div className="min-h-screen flex flex-col">
{/* Top Gray Section */}
<div className="bg-gray-100 p-4 sm:p-6">
  {/* Main Header */}
  <header className="flex flex-col md:flex-row items-start md:items-center justify-between mb-6 gap-4 md:gap-0">
    <div className="flex flex-col sm:flex-row sm:items-center justify-between w-full gap-4 sm:gap-6">
  {/* Left: Logo + Nav */}
  <div className="flex flex-col sm:flex-row items-start sm:items-center gap-2 sm:gap-4 w-full sm:w-auto">
    <img
      src={"/src/assets/image/bg.png"}
      alt="logo"
      className="w-8 h-8 sm:w-10 sm:h-10 object-contain"
    />
    <nav className="flex flex-wrap gap-2 sm:gap-4 text-xs sm:text-sm md:text-base text-gray-600 w-full sm:w-auto">
      <a className="hover:underline truncate">Home</a>
      <a className="font-medium truncate">Claims</a>
      <a className="hover:underline truncate">Messages</a>
    </nav>
  </div>

  {/* Right: User Info + Button */}
  <div className="flex flex-col sm:flex-row items-start sm:items-center gap-2 sm:gap-4 w-full sm:w-auto">
    <div className="text-left sm:text-right">
      <div className="text-sm sm:text-base font-medium truncate">Andy J.</div>
      <div className="text-xs sm:text-sm text-gray-500 truncate">Ford Service</div>
    </div>
    <Button
      className="rounded-lg bg-black text-white w-[200px] h-[30px] sm:w-auto mt-3 sm:mt-0"
      variant="outline"
      size="lg"
    >
      + New
    </Button>
  </div>
</div>

  </header>

  {/* Claim Header */}
  <div className="bg-gray-100 p-4 sm:p-6 rounded-lg mb-6" data-aos="fade-down">
    <div className="mb-4 sm:mb-2">
      <div className="text-xs sm:text-sm text-black mb-1">
        Claims &gt; Action Needed
      </div>
      <h2 className="text-xl sm:text-2xl md:text-3xl font-semibold mb-1 text-black">
        CL-2467802
      </h2>
    </div>

    {/* Grid Header */}
    <div className="grid grid-cols-2 sm:grid-cols-6 gap-2 sm:gap-4 text-xs sm:text-sm md:text-base text-gray-500 font-medium">
      <div>Type</div>
      <div>RO Number</div>
      <div>Date</div>
      <div>Client</div>
      <div>Assigned to</div>
      <div>Current ODO</div>
    </div>

    {/* Grid Values */}
    <div className="grid grid-cols-2 sm:grid-cols-6 gap-2 sm:gap-4 mt-2 text-sm sm:text-base md:text-lg text-gray-800 font-semibold">
      <div>Mechanical</div>
      <div className="truncate">890790123412</div>
      <div>5 May 2024</div>
      <div>Andy J.</div>
      <div>David Jackson</div>
      <div>109,000 mi</div>
    </div>
  </div>
</div>


      {/* Status Box overlapping */}
      <div className="relative z-10 -mt-12 max-w-full sm:max-w-6xl mx-auto px-4 sm:px-0">
        <div className="rounded-xl">
          <StatusList />
        </div>
      </div>

      {/* Secondary Navbar with Submit Button */}
      <div
        className="sticky top-0 z-50 bg-white border-b border-gray-200 shadow flex flex-col sm:flex-row justify-between items-center"
        data-aos="fade-down"
      >
        <div className="max-w-full sm:max-w-6xl mx-auto flex flex-wrap sm:flex-nowrap gap-2 sm:gap-4 p-4 flex-1">
          {sections.map((sec) => (
            <button
              key={sec.id}
              onClick={() => scrollToSection(sec.id)}
              className={`pb-2 text-sm sm:text-base font-medium ${
                activeSection === sec.id
                  ? "border-b-2 border-blue-500 text-blue-500"
                  : "text-gray-500"
              }`}
            >
              {sec.label}
            </button>
          ))}
        </div>

        {/* Submit Button */}
        {showButton && (
          <div className="pr-4 sm:pr-6 mt-2 sm:mt-0">
            <Button
              variant="filled"
              styles={(theme) => ({
                root: {
                  backgroundColor: "#241d1d",
                  color: "#fff",
                  padding: "0.5rem 1.25rem",
                  borderRadius: "0.5rem",
                  fontWeight: 600,
                  boxShadow: "0 4px 6px rgba(0,0,0,0.1)",
                  transition: "background-color 0.3s",
                  "&:hover": { backgroundColor: "#1f1818" },
                },
              })}
              onClick={() => setShowPaymentModal(true)}
            >
              Submit for Payment
            </Button>
          </div>
        )}
      </div>

      {/* Scrollable Content */}
      <div className="bg-white max-w-full sm:max-w-6xl mx-auto p-4 sm:p-6 space-y-6">
        <div ref={(el) => (sectionRefs.current[0] = el)} id="actions" className="scroll-mt-2">
          <ActionsTab />
        </div>
        <div ref={(el) => (sectionRefs.current[1] = el)} id="sublets" className="scroll-mt-2">
          <SubletsTab />
        </div>
        <div ref={(el) => (sectionRefs.current[2] = el)} id="services" className="scroll-mt-2">
          <ServicesTab />
        </div>
        <div ref={(el) => (sectionRefs.current[3] = el)} id="totals" className="scroll-mt-2">
          <TotalsTab />
        </div>
        <div ref={(el) => (sectionRefs.current[4] = el)} id="other" className="scroll-mt-2">
          <OtherTab />
        </div>
      </div>

      {showPaymentModal && (
        <PaymentPage
          modalOpened={showPaymentModal}
          setModalOpened={setShowPaymentModal}
        />
      )}
    </div>
  );
}
