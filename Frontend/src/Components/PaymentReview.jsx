// PaymentReview.jsx
import React from "react";
import { Button, Text } from "@mantine/core";
import Lottie from "lottie-react";
import tickAnimation from "../animations/tick.json";

export default function PaymentReview() {
  const invoiceTotal = 300.55;
  const currentDate = new Date().toLocaleDateString();

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50 p-6">
      <div className="bg-white rounded-lg shadow-xl p-6 max-w-md w-full text-center">
        <div className="w-24 h-24 mx-auto mb-4">
          <Lottie animationData={tickAnimation} loop={false} />
        </div>
        <Text className="text-2xl font-bold mb-1">Payment Submitted!</Text>
        <Text className="text-gray-500 mb-6">Your invoice has been reviewed</Text>

        <div className="bg-gray-50 p-4 rounded-lg border border-gray-200 mb-4 text-left">
          <Text className="font-semibold">Invoice Total: ${invoiceTotal.toFixed(2)}</Text>
          <Text className="text-gray-500 text-sm">Review Date: {currentDate}</Text>
          <Text className="text-gray-500 text-sm">
            Money will be released to your account shortly.
          </Text>
        </div>

        <div className="flex flex-col md:flex-row gap-3 mt-4">
          <Button fullWidth color="dark" onClick={() => alert("Message sent!")}>
            Send Message
          </Button>
          <Button fullWidth variant="outline" onClick={() => (window.location.href = "/")}>
            Back Home
          </Button>
        </div>
      </div>
    </div>
  );
}
