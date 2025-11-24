import React, { useState, useEffect } from "react";
import { MantineProvider } from "@mantine/core";
import { useLocalStorage } from "@mantine/hooks";

import TabsContainer from "./Components/Tabs/TabsContainer";
import MainLayout from "./Components/Header/Header";
import PaymentModal from "./Components/PaymentPage";

export default function App() {
  // THEME (Your existing code)
  const [colorScheme, setColorScheme] = useLocalStorage({
    key: "mantine-color-scheme",
    defaultValue: "light",
  });

  const toggleColorScheme = (value) =>
    setColorScheme(value || (colorScheme === "dark" ? "light" : "dark"));

  // -----------------------------
  // ⭐ PAYMENT MODAL STATES
  // -----------------------------
  const [showPaymentModal, setShowPaymentModal] = useState(false);
  const [showSuccessPage, setShowSuccessPage] = useState(false);
  const [paymentModalTab, setPaymentModalTab] = useState("sublets");

  const [uploadedFiles, setUploadedFiles] = useState([]);
  const [availableFiles, setAvailableFiles] = useState([]);
  const [selectedFile, setSelectedFile] = useState(null);
  const [acceptedInvoices, setAcceptedInvoices] = useState(false);

  const [total, setTotal] = useState(410); // Example total

  // -----------------------------
  // ⭐ 1. UPLOAD FILES
  // -----------------------------
  const handleFileUpload = async (e) => {
    const files = e.target.files;
    const formData = new FormData();

    for (let file of files) {
      formData.append("files", file);
    }

    const res = await fetch("http://localhost:5000/api/invoices/upload", {
      method: "POST",
      body: formData,
    });

    const data = await res.json();
    setUploadedFiles(data.files);
  };

  // -----------------------------
  // ⭐ 2. LOAD SAVED FILES
  // -----------------------------
  useEffect(() => {
    fetch("http://localhost:5000/api/invoices/list")
      .then((res) => res.json())
      .then((data) => setAvailableFiles(data));
  }, []);

  // -----------------------------
  // ⭐ 3. FINAL PAYMENT SUBMIT
  // -----------------------------
  const handlePaymentSubmit = async () => {
    const res = await fetch("http://localhost:5000/api/payments/submit", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        file: selectedFile,
        total,
      }),
    });

    const data = await res.json();

    setShowSuccessPage(true);
  };

  // RESET FLOW
  const handleNewSubmission = () => {
    setShowSuccessPage(false);
    setAcceptedInvoices(false);
    setSelectedFile(null);
  };

  return (
    <MantineProvider withGlobalStyles withNormalizeCSS theme={{ colorScheme }}>
      <div className="min-h-screen bg-background text-foreground">
        <MainLayout
          toggleColorScheme={toggleColorScheme}
          colorScheme={colorScheme}
        >
          {/* YOUR MAIN APP TABS */}
          <TabsContainer />

          ⭐ PAYMENT MODAL
          <PaymentModal
            showPaymentModal={showPaymentModal}
            setShowPaymentModal={setShowPaymentModal}
            showSuccessPage={showSuccessPage}
            setShowSuccessPage={setShowSuccessPage}
            paymentModalTab={paymentModalTab}
            setPaymentModalTab={setPaymentModalTab}
            uploadedFiles={uploadedFiles}
            availableFiles={availableFiles}
            selectedFile={selectedFile}
            setSelectedFile={setSelectedFile}
            acceptedInvoices={acceptedInvoices}
            setAcceptedInvoices={setAcceptedInvoices}
            handleFileUpload={handleFileUpload}
            handlePaymentSubmit={handlePaymentSubmit}
            handleNewSubmission={handleNewSubmission}
            total={total}
          />
        </MainLayout>
      </div>
    </MantineProvider>
  );
}
