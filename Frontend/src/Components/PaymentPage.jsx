// src/Components/PaymentPage.jsx
import React, { useState } from "react";
import { Button, Text } from "@mantine/core";
import Lottie from "lottie-react";
import tickAnimation from "../animations/tick.json";

// -------------------------
// Invoice Upload Component
// -------------------------
function InvoiceUpload({ files, setFiles }) {
  return (
    <div className="mb-6">
      <Text className="font-semibold mb-2">Upload Invoice (PDF/Word, max 4MB)</Text>
      <input
        type="file"
        accept=".pdf,.doc,.docx"
        multiple
        onChange={(e) => setFiles(Array.from(e.target.files))}
        className="w-full border border-gray-300 rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
      />
    </div>
  );
}

// -------------------------
// Payment Method Modal
// -------------------------
function PaymentMethodModal({
  opened,
  setOpened,
  paymentMethod,
  setPaymentMethod,
  accountEnding,
  setAccountEnding,
}) {
  if (!opened) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
      <div className="bg-white p-6 rounded-lg max-w-sm w-full shadow-lg relative">
        <button
          className="absolute top-3 right-3 text-gray-500 text-lg font-bold hover:text-gray-700"
          onClick={() => setOpened(false)}
        >
          ✕
        </button>
        <Text className="font-semibold text-lg mb-3">Payment Method</Text>

        <select
          value={paymentMethod}
          onChange={(e) => setPaymentMethod(e.target.value)}
          className="w-full border border-gray-300 rounded-lg p-2 mb-3 focus:outline-none focus:ring-2 focus:ring-blue-400"
        >
          <option value="Wire Transfer">Wire Transfer</option>
          <option value="Credit Card">Credit Card</option>
          <option value="PayPal">PayPal</option>
        </select>

        <Text className="text-gray-500 text-sm mb-2">Ending in {accountEnding}</Text>
        <input
          type="text"
          placeholder="Change last 4 digits"
          value={accountEnding}
          onChange={(e) => setAccountEnding(e.target.value)}
          className="w-full border border-gray-300 rounded-lg p-2 mb-4 focus:outline-none focus:ring-2 focus:ring-blue-400"
        />

        <Button fullWidth onClick={() => setOpened(false)}>
          Save
        </Button>
      </div>
    </div>
  );
}

// -------------------------
// Payment Page Component
// -------------------------
export default function PaymentPage({ modalOpened, setModalOpened }) {
  const [files, setFiles] = useState([]);
  const [paymentMethod, setPaymentMethod] = useState("Wire Transfer");
  const [accountEnding, setAccountEnding] = useState("9536");
  const [paymentModalOpened, setPaymentModalOpened] = useState(false);

  const invoiceTotal = 300.55;

  const submitPayment = async () => {
    if (!files.length) {
      alert("Please upload at least one invoice!");
      return;
    }

    const formData = new FormData();
    files.forEach((f) => formData.append("files", f));
    formData.append("amount", invoiceTotal);

    try {
      const response = await fetch("http://localhost:5000/pay", {
        method: "POST",
        body: formData,
      });
      if (!response.ok) throw new Error("Network response was not ok");
      const data = await response.json();
      alert("Payment submitted!");
      console.log(data);
      setModalOpened(false);
    } catch (error) {
      console.error("Payment submission failed:", error);
      alert("Payment submission failed!");
    }
  };

  if (!modalOpened) return null;

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-black/40">
      <div className="bg-white rounded-l-lg p-6 w-full max-w-md h-full overflow-y-auto shadow-xl flex flex-col relative">
        {/* Close */}
        <button
          className="absolute top-3 right-3 text-gray-500 text-xl font-bold hover:text-gray-700"
          onClick={() => setModalOpened(false)}
        >
          ✕
        </button>

        {/* Title & Subtitle */}
        <div className="mb-6">
          <Text className="text-2xl font-semibold mb-1">Submit for Payment</Text>
          <Text className="text-gray-500 text-sm">Upload your invoices to proceed</Text>
        </div>

        {/* Invoice Total + Tick */}
        <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg border border-gray-200 mb-6">
          <div>
            <Text className="text-gray-500 text-sm">Invoice Total</Text>
            <Text className="text-2xl font-bold text-gray-900">${invoiceTotal.toFixed(2)}</Text>
          </div>
          <div style={{ width: 40, height: 40 }}>
            <Lottie animationData={tickAnimation} loop={false} />
          </div>
        </div>

        {/* Invoice Upload */}
        <InvoiceUpload files={files} setFiles={setFiles} />

        {/* Selected Payment Method */}
        <div className="flex justify-between items-center p-4 bg-gray-50 rounded-lg border border-gray-200 mb-6">
          <div>
            <Text className="font-semibold">{paymentMethod}</Text>
            <Text className="text-gray-500 text-sm">Ending in {accountEnding}</Text>
          </div>
          <Button variant="light" size="sm" onClick={() => setPaymentModalOpened(true)}>
            Edit
          </Button>
        </div>

        {/* Actions */}
        <div className="flex flex-col md:flex-row justify-end gap-2">
          <Button variant="outline" onClick={() => setModalOpened(false)}>
            Cancel
          </Button>
          <Button
            color="dark"
            className="bg-black rounded-lg p-3 text-white shadow"
            onClick={submitPayment}
          >
            Submit for Payment
          </Button>
        </div>

        {/* Payment Method Modal */}
        <PaymentMethodModal
          opened={paymentModalOpened}
          setOpened={setPaymentModalOpened}
          paymentMethod={paymentMethod}
          setPaymentMethod={setPaymentMethod}
          accountEnding={accountEnding}
          setAccountEnding={setAccountEnding}
        />
      </div>
    </div>
  );
}
