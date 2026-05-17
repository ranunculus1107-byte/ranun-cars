import { useVehicle } from "@/context/VehicleContext";
import { useNavigate } from "@tanstack/react-router";
import {
  Building2,
  Check,
  ChevronLeft,
  CreditCard,
  Loader2,
  Lock,
  ShieldCheck,
  Smartphone,
} from "lucide-react";
import { useState } from "react";

type Step = 1 | 2 | "success";
type PaymentTab = "upi" | "cards" | "netbanking";

interface FormData {
  fullName: string;
  email: string;
  phone: string;
  vehicleInterest: string;
  address: string;
  financingOption: string;
  tradeIn: string;
}

interface FormErrors {
  fullName?: string;
  email?: string;
  phone?: string;
  vehicleInterest?: string;
  address?: string;
  financingOption?: string;
}

const POPULAR_VEHICLES = [
  "Mercedes-Benz S-Class",
  "BMW 7 Series",
  "Audi A8",
  "Royal Enfield Meteor 350",
  "Tata Prima 4028.S",
  "Mahindra XUV700",
];

const BANKS = [
  "State Bank of India",
  "HDFC Bank",
  "ICICI Bank",
  "Axis Bank",
  "Kotak Mahindra Bank",
  "Punjab National Bank",
];

const FINANCING_OPTIONS = [
  { value: "Full Payment", label: "Full Payment" },
  { value: "EMI - 12 Months", label: "EMI – 12 Months" },
  { value: "EMI - 24 Months", label: "EMI – 24 Months" },
  { value: "EMI - 36 Months", label: "EMI – 36 Months" },
  { value: "Bank Loan", label: "Bank Loan" },
];

function inputCls(hasError?: boolean) {
  return `w-full px-4 py-3 rounded-lg text-[#f5f5f5] placeholder-[#6b7280] text-sm outline-none transition-all duration-200 focus:ring-2 ${
    hasError
      ? "border border-red-500 bg-[#1a0f0f] focus:ring-red-500/40"
      : "border border-[#374151] bg-[#0f0f1e] focus:border-[#FFD700] focus:ring-[#FFD700]/20"
  }`;
}

function FieldError({ msg }: { msg?: string }) {
  if (!msg) return null;
  return <p className="mt-1 text-xs text-red-400">{msg}</p>;
}

function Label({
  children,
  required,
  htmlFor,
}: { children: React.ReactNode; required?: boolean; htmlFor?: string }) {
  return (
    <label
      htmlFor={htmlFor}
      className="block text-xs font-semibold uppercase tracking-widest text-[#9ca3af] mb-2"
    >
      {children}
      {required && <span className="text-[#FFD700] ml-1">*</span>}
    </label>
  );
}

function validate(form: FormData): FormErrors {
  const errors: FormErrors = {};
  if (!form.fullName.trim()) errors.fullName = "Full name is required.";
  if (!form.email.trim()) {
    errors.email = "Email is required.";
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
    errors.email = "Enter a valid email address.";
  }
  if (!form.phone.trim()) {
    errors.phone = "Phone number is required.";
  } else if (!/^[6-9]\d{9}$/.test(form.phone.replace(/\s/g, ""))) {
    errors.phone = "Enter a valid 10-digit Indian mobile number.";
  }
  if (!form.vehicleInterest.trim())
    errors.vehicleInterest = "Please select or enter a vehicle.";
  if (!form.address.trim()) errors.address = "Address is required.";
  if (!form.financingOption)
    errors.financingOption = "Please select a financing option.";
  return errors;
}

export default function BuyerForm() {
  const navigate = useNavigate();
  const { selectedVehicle, selectedPrice } = useVehicle();

  const [step, setStep] = useState<Step>(1);
  const [paymentTab, setPaymentTab] = useState<PaymentTab>("upi");
  const [payLoading, setPayLoading] = useState(false);
  const [txnId] = useState(
    () => `RANUN-${Math.floor(10000000 + Math.random() * 90000000)}`,
  );
  const [selectedBank, setSelectedBank] = useState("");

  const [form, setForm] = useState<FormData>({
    fullName: "",
    email: "",
    phone: "",
    vehicleInterest: selectedVehicle || "",
    address: "",
    financingOption: "",
    tradeIn: "",
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [touched, setTouched] = useState<
    Partial<Record<keyof FormData, boolean>>
  >({});

  const [card, setCard] = useState({
    number: "",
    expiry: "",
    cvv: "",
    name: "",
  });
  const [upiId, setUpiId] = useState("");

  function handleChange(field: keyof FormData, value: string) {
    const updated = { ...form, [field]: value };
    setForm(updated);
    if (touched[field]) {
      const errs = validate(updated);
      setErrors((prev) => ({
        ...prev,
        [field]: errs[field as keyof FormErrors],
      }));
    }
  }

  function handleBlur(field: keyof FormData) {
    setTouched((prev) => ({ ...prev, [field]: true }));
    const errs = validate(form);
    setErrors((prev) => ({
      ...prev,
      [field]: errs[field as keyof FormErrors],
    }));
  }

  function handleSubmit() {
    const allTouched = Object.fromEntries(
      Object.keys(form).map((k) => [k, true]),
    ) as Partial<Record<keyof FormData, boolean>>;
    setTouched(allTouched);
    const errs = validate(form);
    setErrors(errs);
    if (Object.keys(errs).length === 0) setStep(2);
  }

  function handlePay() {
    setPayLoading(true);
    setTimeout(() => {
      setPayLoading(false);
      setStep("success");
    }, 2200);
  }

  function formatCardNumber(val: string) {
    return val
      .replace(/\D/g, "")
      .slice(0, 16)
      .replace(/(\d{4})/g, "$1 ")
      .trim();
  }
  function formatExpiry(val: string) {
    const d = val.replace(/\D/g, "").slice(0, 4);
    if (d.length >= 3) return `${d.slice(0, 2)}/${d.slice(2)}`;
    return d;
  }

  // ── Success state ─────────────────────────────────────────────────────
  if (step === "success") {
    return (
      <div
        className="min-h-[80vh] flex items-center justify-center px-4 py-16"
        style={{ backgroundColor: "#0a0a1a" }}
      >
        <div
          className="w-full max-w-md rounded-2xl p-10 text-center"
          style={{
            background: "linear-gradient(135deg, #0f0f1e 0%, #141430 100%)",
            border: "1px solid #2a2a50",
          }}
        >
          <div
            className="w-24 h-24 rounded-full flex items-center justify-center mx-auto mb-6 animate-bounce"
            style={{
              background: "linear-gradient(135deg, #059669 0%, #10b981 100%)",
              boxShadow: "0 0 40px rgba(16,185,129,0.4)",
            }}
          >
            <Check className="w-12 h-12 text-white" strokeWidth={3} />
          </div>
          <h2
            className="text-3xl font-bold mb-3"
            style={{
              fontFamily: "'Playfair Display', serif",
              color: "#f5f5f5",
            }}
          >
            Payment Initiated Successfully!
          </h2>
          <p className="text-[#9ca3af] text-sm leading-relaxed mb-6">
            Your inquiry for{" "}
            <span style={{ color: "#FFD700" }} className="font-semibold">
              {form.vehicleInterest}
            </span>{" "}
            has been submitted. Our team will contact you within 24 hours.
          </p>
          <div
            className="rounded-lg px-4 py-3 mb-8 text-sm"
            style={{ background: "#0a0a18", border: "1px solid #2a2a50" }}
          >
            <span className="text-[#6b7280] text-xs uppercase tracking-widest">
              Transaction ID
            </span>
            <p
              className="font-mono font-bold mt-1"
              style={{ color: "#FFD700" }}
            >
              {txnId}
            </p>
          </div>
          <button
            type="button"
            onClick={() => navigate({ to: "/vehicles" })}
            className="w-full py-4 rounded-xl font-semibold text-[#0f0f1e] text-sm tracking-widest uppercase transition-all duration-200 hover:opacity-90 hover:scale-[1.02]"
            style={{
              background: "linear-gradient(135deg, #FFD700 0%, #FFA500 100%)",
            }}
            data-ocid="success.back_to_vehicles_button"
          >
            Back to Vehicles
          </button>
        </div>
      </div>
    );
  }

  // ── Step 2: Payment ────────────────────────────────────────────────────
  if (step === 2) {
    return (
      <div
        className="min-h-screen px-4 py-16"
        style={{ backgroundColor: "#0a0a1a" }}
      >
        <div className="max-w-2xl mx-auto">
          <div className="mb-10">
            <button
              type="button"
              onClick={() => setStep(1)}
              className="flex items-center gap-2 text-sm text-[#9ca3af] hover:text-[#FFD700] transition-colors duration-200 mb-6"
              data-ocid="payment.back_button"
            >
              <ChevronLeft className="w-4 h-4" /> Edit Buyer Details
            </button>
            <h1
              className="text-4xl font-bold"
              style={{
                fontFamily: "'Playfair Display', serif",
                color: "#f5f5f5",
              }}
            >
              Complete <span style={{ color: "#FFD700" }}>Payment</span>
            </h1>
            <p className="text-[#6b7280] mt-2 text-sm">
              Review your order and complete the secure transaction
            </p>
          </div>

          {/* Order Summary */}
          <div
            className="rounded-2xl p-6 mb-6"
            style={{ background: "#0f0f1e", border: "1px solid #2a2a50" }}
            data-ocid="payment.order_summary"
          >
            <h3
              className="text-xs uppercase tracking-widest font-bold mb-5"
              style={{ color: "#FFD700" }}
            >
              Order Summary
            </h3>
            <div className="space-y-3 text-sm">
              {[
                { label: "Vehicle", value: form.vehicleInterest },
                { label: "Financing", value: form.financingOption },
                { label: "Base Amount", value: selectedPrice || "\u20B90" },
                { label: "Processing Fee", value: "\u20B9500" },
              ].map((row) => (
                <div
                  key={row.label}
                  className="flex justify-between items-center"
                >
                  <span className="text-[#6b7280]">{row.label}</span>
                  <span className="text-[#f5f5f5] font-medium">
                    {row.value}
                  </span>
                </div>
              ))}
              <div
                className="border-t pt-3 mt-3 flex justify-between items-center"
                style={{ borderColor: "#2a2a50" }}
              >
                <span className="font-bold text-[#f5f5f5]">Total</span>
                <span
                  className="text-xl font-bold"
                  style={{ color: "#FFD700" }}
                >
                  {selectedPrice ? `${selectedPrice} + ₹500` : "₹500"}
                </span>
              </div>
            </div>
          </div>

          {/* Razorpay Widget */}
          <div
            className="rounded-2xl overflow-hidden"
            style={{
              background: "#0f0f1e",
              border: "1px solid #2a2a50",
              boxShadow: "0 20px 60px rgba(0,0,0,0.5)",
            }}
            data-ocid="payment.widget"
          >
            <div
              className="px-6 py-4 flex items-center justify-between"
              style={{
                background: "#141430",
                borderBottom: "1px solid #2a2a50",
              }}
            >
              <div className="flex items-center gap-3">
                <span
                  className="text-xl font-black tracking-tight"
                  style={{ color: "#528FF0" }}
                >
                  razorpay
                </span>
                <div
                  className="flex items-center gap-1 px-2 py-0.5 rounded text-xs font-semibold"
                  style={{
                    background: "rgba(82,143,240,0.15)",
                    color: "#528FF0",
                    border: "1px solid rgba(82,143,240,0.3)",
                  }}
                >
                  <ShieldCheck className="w-3 h-3" /> Secure Payment
                </div>
              </div>
              <span className="text-lg font-bold text-[#f5f5f5]">
                {selectedPrice ? `${selectedPrice} + ₹500` : "₹500"}
              </span>
            </div>

            {/* Tabs */}
            <div className="flex" style={{ borderBottom: "1px solid #2a2a50" }}>
              {(
                [
                  ["upi", <Smartphone key="upi" className="w-4 h-4" />, "UPI"],
                  [
                    "cards",
                    <CreditCard key="cards" className="w-4 h-4" />,
                    "Cards",
                  ],
                  [
                    "netbanking",
                    <Building2 key="nb" className="w-4 h-4" />,
                    "Net Banking",
                  ],
                ] as [PaymentTab, React.ReactNode, string][]
              ).map(([tab, icon, label]) => (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setPaymentTab(tab)}
                  className="flex-1 flex items-center justify-center gap-2 py-3.5 text-sm font-semibold transition-all duration-200"
                  style={{
                    color: paymentTab === tab ? "#528FF0" : "#6b7280",
                    borderBottom:
                      paymentTab === tab
                        ? "2px solid #528FF0"
                        : "2px solid transparent",
                    background:
                      paymentTab === tab
                        ? "rgba(82,143,240,0.06)"
                        : "transparent",
                  }}
                  data-ocid={`payment.tab_${tab}`}
                >
                  {icon} {label}
                </button>
              ))}
            </div>

            {/* Tab Content */}
            <div className="px-6 py-6">
              {paymentTab === "upi" && (
                <div className="space-y-5" data-ocid="payment.upi_panel">
                  <div>
                    <Label htmlFor="payment-upi">UPI ID</Label>
                    <input
                      type="text"
                      id="payment-upi"
                      className={inputCls()}
                      placeholder="yourname@upi"
                      value={upiId}
                      onChange={(e) => setUpiId(e.target.value)}
                    />
                  </div>
                  <div className="flex flex-wrap gap-3">
                    {["GPay", "PhonePe", "BHIM", "Paytm"].map((app) => (
                      <span
                        key={app}
                        className="px-4 py-2 rounded-lg text-sm font-bold cursor-pointer transition-all duration-200 hover:scale-105"
                        style={{
                          background: "#141430",
                          border: "1px solid #2a2a50",
                          color: "#f5f5f5",
                        }}
                      >
                        {app}
                      </span>
                    ))}
                  </div>
                  <button
                    type="button"
                    onClick={handlePay}
                    disabled={payLoading}
                    className="w-full py-4 rounded-xl font-bold text-white text-sm tracking-widest uppercase transition-all duration-200 hover:opacity-90 disabled:opacity-60 flex items-center justify-center gap-2"
                    style={{
                      background:
                        "linear-gradient(135deg, #528FF0 0%, #3a6fd8 100%)",
                    }}
                    data-ocid="payment.upi_pay_button"
                  >
                    {payLoading ? (
                      <>
                        <Loader2 className="w-5 h-5 animate-spin" />{" "}
                        Processing...
                      </>
                    ) : (
                      "Verify & Pay"
                    )}
                  </button>
                </div>
              )}

              {paymentTab === "cards" && (
                <div className="space-y-4" data-ocid="payment.cards_panel">
                  <div>
                    <Label htmlFor="payment-card-number">Card Number</Label>
                    <input
                      type="text"
                      id="payment-card-number"
                      className={inputCls()}
                      placeholder="0000 0000 0000 0000"
                      value={card.number}
                      onChange={(e) =>
                        setCard((p) => ({
                          ...p,
                          number: formatCardNumber(e.target.value),
                        }))
                      }
                      maxLength={19}
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="payment-card-expiry">Expiry</Label>
                      <input
                        type="text"
                        id="payment-card-expiry"
                        className={inputCls()}
                        placeholder="MM/YY"
                        value={card.expiry}
                        onChange={(e) =>
                          setCard((p) => ({
                            ...p,
                            expiry: formatExpiry(e.target.value),
                          }))
                        }
                        maxLength={5}
                      />
                    </div>
                    <div>
                      <Label htmlFor="payment-card-cvv">CVV</Label>
                      <input
                        type="password"
                        id="payment-card-cvv"
                        className={inputCls()}
                        placeholder="\u2022\u2022\u2022"
                        value={card.cvv}
                        onChange={(e) =>
                          setCard((p) => ({
                            ...p,
                            cvv: e.target.value.replace(/\D/g, "").slice(0, 4),
                          }))
                        }
                        maxLength={4}
                      />
                    </div>
                  </div>
                  <div>
                    <Label htmlFor="payment-card-name">Name on Card</Label>
                    <input
                      type="text"
                      id="payment-card-name"
                      className={inputCls()}
                      placeholder="As printed on card"
                      value={card.name}
                      onChange={(e) =>
                        setCard((p) => ({ ...p, name: e.target.value }))
                      }
                    />
                  </div>
                  <button
                    type="button"
                    onClick={handlePay}
                    disabled={payLoading}
                    className="w-full py-4 rounded-xl font-bold text-white text-sm tracking-widest uppercase transition-all duration-200 hover:opacity-90 disabled:opacity-60 flex items-center justify-center gap-2"
                    style={{
                      background:
                        "linear-gradient(135deg, #528FF0 0%, #3a6fd8 100%)",
                    }}
                    data-ocid="payment.cards_pay_button"
                  >
                    {payLoading ? (
                      <>
                        <Loader2 className="w-5 h-5 animate-spin" />{" "}
                        Processing...
                      </>
                    ) : (
                      `Pay ${selectedPrice ? `${selectedPrice} + ₹500` : "₹500"}`
                    )}
                  </button>
                </div>
              )}

              {paymentTab === "netbanking" && (
                <div className="space-y-5" data-ocid="payment.netbanking_panel">
                  <div>
                    <Label htmlFor="payment-bank">Select Bank</Label>
                    <select
                      id="payment-bank"
                      className={inputCls()}
                      value={selectedBank}
                      onChange={(e) => setSelectedBank(e.target.value)}
                    >
                      <option value="" disabled>
                        Choose your bank\u2026
                      </option>
                      {BANKS.map((b) => (
                        <option key={b} value={b}>
                          {b}
                        </option>
                      ))}
                    </select>
                  </div>
                  <button
                    type="button"
                    onClick={handlePay}
                    disabled={payLoading}
                    className="w-full py-4 rounded-xl font-bold text-white text-sm tracking-widest uppercase transition-all duration-200 hover:opacity-90 disabled:opacity-60 flex items-center justify-center gap-2"
                    style={{
                      background:
                        "linear-gradient(135deg, #528FF0 0%, #3a6fd8 100%)",
                    }}
                    data-ocid="payment.netbanking_pay_button"
                  >
                    {payLoading ? (
                      <>
                        <Loader2 className="w-5 h-5 animate-spin" />{" "}
                        Processing...
                      </>
                    ) : (
                      "Proceed to Bank"
                    )}
                  </button>
                </div>
              )}
            </div>

            <div
              className="px-6 py-3 flex items-center justify-center gap-2 text-xs"
              style={{
                background: "#0a0a18",
                borderTop: "1px solid #2a2a50",
                color: "#4b5563",
              }}
            >
              <Lock className="w-3.5 h-3.5" />
              <span>100% Secure \u00B7 256-bit SSL Encrypted</span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // ── Step 1: Buyer Form ─────────────────────────────────────────────────
  return (
    <div
      className="min-h-screen px-4 py-16"
      style={{ backgroundColor: "#0a0a1a" }}
    >
      <div className="max-w-2xl mx-auto">
        <div className="mb-10">
          <p
            className="text-xs uppercase tracking-widest font-bold mb-2"
            style={{ color: "#FFD700" }}
          >
            Ranun Cars
          </p>
          <h1
            className="text-4xl font-bold leading-tight"
            style={{
              fontFamily: "'Playfair Display', serif",
              color: "#f5f5f5",
            }}
          >
            Vehicle Inquiry{" "}
            <span style={{ color: "#FFD700" }}>&amp; Purchase</span>
          </h1>
          <p className="text-[#6b7280] mt-2 text-sm">
            Fill in your details to inquire or purchase your dream vehicle
          </p>
        </div>

        {selectedVehicle && (
          <div
            className="rounded-xl px-5 py-4 mb-8 flex items-center gap-3"
            style={{
              background:
                "linear-gradient(135deg, rgba(255,215,0,0.08) 0%, rgba(255,165,0,0.05) 100%)",
              border: "1px solid rgba(255,215,0,0.3)",
            }}
            data-ocid="form.vehicle_banner"
          >
            <div
              className="w-2 h-2 rounded-full flex-shrink-0"
              style={{ background: "#FFD700" }}
            />
            <p className="text-sm">
              <span className="text-[#9ca3af]">Inquiring about: </span>
              <span className="font-bold" style={{ color: "#FFD700" }}>
                {selectedVehicle}
              </span>
            </p>
          </div>
        )}

        <div
          className="rounded-2xl p-8 space-y-6"
          style={{ background: "#0f0f1e", border: "1px solid #2a2a50" }}
          data-ocid="buyer.form"
        >
          <div>
            <Label required htmlFor="buyer-fullname">
              Full Name
            </Label>
            <input
              type="text"
              id="buyer-fullname"
              className={inputCls(!!errors.fullName)}
              placeholder="e.g. Rajesh Kumar"
              value={form.fullName}
              onChange={(e) => handleChange("fullName", e.target.value)}
              onBlur={() => handleBlur("fullName")}
            />
            <FieldError msg={errors.fullName} />
          </div>

          <div>
            <Label required htmlFor="buyer-email">
              Email Address
            </Label>
            <input
              type="email"
              id="buyer-email"
              className={inputCls(!!errors.email)}
              placeholder="you@example.com"
              value={form.email}
              onChange={(e) => handleChange("email", e.target.value)}
              onBlur={() => handleBlur("email")}
            />
            <FieldError msg={errors.email} />
          </div>

          <div>
            <Label required htmlFor="buyer-phone">
              Phone Number
            </Label>
            <input
              type="tel"
              id="buyer-phone"
              className={inputCls(!!errors.phone)}
              placeholder="10-digit Indian mobile (e.g. 9876543210)"
              value={form.phone}
              onChange={(e) =>
                handleChange(
                  "phone",
                  e.target.value.replace(/\D/g, "").slice(0, 10),
                )
              }
              onBlur={() => handleBlur("phone")}
            />
            <FieldError msg={errors.phone} />
          </div>

          <div>
            <Label required htmlFor="buyer-vehicle">
              Vehicle Interest
            </Label>
            <select
              id="buyer-vehicle"
              className={inputCls(!!errors.vehicleInterest)}
              value={form.vehicleInterest}
              onChange={(e) => handleChange("vehicleInterest", e.target.value)}
              onBlur={() => handleBlur("vehicleInterest")}
            >
              <option value="" disabled>
                Select a vehicle\u2026
              </option>
              {POPULAR_VEHICLES.map((v) => (
                <option key={v} value={v}>
                  {v}
                </option>
              ))}
            </select>
            <FieldError msg={errors.vehicleInterest} />
          </div>

          <div>
            <Label required htmlFor="buyer-address">
              Address
            </Label>
            <textarea
              id="buyer-address"
              rows={3}
              className={`${inputCls(!!errors.address)} resize-none`}
              placeholder="House no., Street, City, State, Pincode"
              value={form.address}
              onChange={(e) => handleChange("address", e.target.value)}
              onBlur={() => handleBlur("address")}
            />
            <FieldError msg={errors.address} />
          </div>

          <div>
            <Label required htmlFor="buyer-financing">
              Financing Option
            </Label>
            <select
              id="buyer-financing"
              className={inputCls(!!errors.financingOption)}
              value={form.financingOption}
              onChange={(e) => handleChange("financingOption", e.target.value)}
              onBlur={() => handleBlur("financingOption")}
            >
              <option value="" disabled>
                Select financing option\u2026
              </option>
              {FINANCING_OPTIONS.map((o) => (
                <option key={o.value} value={o.value}>
                  {o.label}
                </option>
              ))}
            </select>
            <FieldError msg={errors.financingOption} />
          </div>

          <div>
            <Label>
              Trade-In Details{" "}
              <span className="text-[#4b5563] normal-case font-normal">
                (optional)
              </span>
            </Label>
            <textarea
              id="buyer-tradein"
              rows={3}
              className={`${inputCls()} resize-none`}
              placeholder="Do you have a vehicle to trade in? Describe make, model, year, and condition\u2026"
              value={form.tradeIn}
              onChange={(e) => handleChange("tradeIn", e.target.value)}
            />
          </div>

          <button
            type="button"
            onClick={handleSubmit}
            className="w-full py-4 rounded-xl font-bold text-[#0f0f1e] text-sm tracking-widest uppercase transition-all duration-200 hover:opacity-90 hover:scale-[1.01] active:scale-[0.99] mt-2"
            style={{
              background: "linear-gradient(135deg, #FFD700 0%, #FFA500 100%)",
              boxShadow: "0 4px 24px rgba(255,215,0,0.3)",
            }}
            data-ocid="buyer.submit_button"
          >
            Proceed to Payment
          </button>
        </div>
      </div>
    </div>
  );
}
