"use client";

import { paymentMethods } from "@/data/PaymentMethods";
import { Icon } from "@/components/ui/Icon";

export interface CoursePaymentCardProps {
  selectedPayment: string;
  setSelectedPayment: (value: string) => void;
}

export function CoursePaymentCard({
  selectedPayment,
  setSelectedPayment,
}: CoursePaymentCardProps) {
  return (
    <section className="panel payment-panel">
      <div className="payment-title">
        <div>
          <p className="eyebrow">UNLOCK THE FULL COURSE</p>
          <h3>Keep learning</h3>
        </div>
        <span className="price-tag">D 250</span>
      </div>
      <p className="payment-description">
        Get all 12 lessons, downloadable files and lifetime access.
      </p>
      <button
        className="button wave-button"
        onClick={() =>
          setSelectedPayment(selectedPayment === "Wave" ? "" : "Wave")
        }
      >
        <span className="wave-mark-small">W</span> Pay with Wave{" "}
        <Icon name="arrow" size={16} />
      </button>
      <div className="payment-methods">
        <span>Also accepted</span>
        {paymentMethods.map((method) => (
          <button
            className={selectedPayment === method ? "method-selected" : ""}
            key={method}
            onClick={() => setSelectedPayment(method)}
          >
            {method}
          </button>
        ))}
      </div>
      {selectedPayment && (
        <p className="payment-feedback" role="status">
          {selectedPayment} selected. Checkout will open securely.
        </p>
      )}
      <p className="secure-note">
        <Icon name="lock" size={12} /> Secure payment · Prices in Gambian
        dalasi
      </p>
    </section>
  );
}
