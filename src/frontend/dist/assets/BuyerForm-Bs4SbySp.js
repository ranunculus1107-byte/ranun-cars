import { c as createLucideIcon, u as useNavigate, a as useVehicle, r as reactExports, j as jsxRuntimeExports } from "./index-Bf3S7Ma-.js";
import { C as CreditCard } from "./credit-card-QRqrP7E8.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$6 = [
  ["path", { d: "M6 22V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18Z", key: "1b4qmf" }],
  ["path", { d: "M6 12H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h2", key: "i71pzd" }],
  ["path", { d: "M18 9h2a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-2", key: "10jefs" }],
  ["path", { d: "M10 6h4", key: "1itunk" }],
  ["path", { d: "M10 10h4", key: "tcdvrf" }],
  ["path", { d: "M10 14h4", key: "kelpxr" }],
  ["path", { d: "M10 18h4", key: "1ulq68" }]
];
const Building2 = createLucideIcon("building-2", __iconNode$6);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$5 = [["path", { d: "M20 6 9 17l-5-5", key: "1gmf2c" }]];
const Check = createLucideIcon("check", __iconNode$5);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$4 = [["path", { d: "m15 18-6-6 6-6", key: "1wnfg3" }]];
const ChevronLeft = createLucideIcon("chevron-left", __iconNode$4);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$3 = [["path", { d: "M21 12a9 9 0 1 1-6.219-8.56", key: "13zald" }]];
const LoaderCircle = createLucideIcon("loader-circle", __iconNode$3);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$2 = [
  ["rect", { width: "18", height: "11", x: "3", y: "11", rx: "2", ry: "2", key: "1w4ew1" }],
  ["path", { d: "M7 11V7a5 5 0 0 1 10 0v4", key: "fwvmzm" }]
];
const Lock = createLucideIcon("lock", __iconNode$2);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  [
    "path",
    {
      d: "M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",
      key: "oel41y"
    }
  ],
  ["path", { d: "m9 12 2 2 4-4", key: "dzmm74" }]
];
const ShieldCheck = createLucideIcon("shield-check", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["rect", { width: "14", height: "20", x: "5", y: "2", rx: "2", ry: "2", key: "1yt0o3" }],
  ["path", { d: "M12 18h.01", key: "mhygvu" }]
];
const Smartphone = createLucideIcon("smartphone", __iconNode);
const POPULAR_VEHICLES = [
  "Mercedes-Benz S-Class",
  "BMW 7 Series",
  "Audi A8",
  "Royal Enfield Meteor 350",
  "Tata Prima 4028.S",
  "Mahindra XUV700"
];
const BANKS = [
  "State Bank of India",
  "HDFC Bank",
  "ICICI Bank",
  "Axis Bank",
  "Kotak Mahindra Bank",
  "Punjab National Bank"
];
const FINANCING_OPTIONS = [
  { value: "Full Payment", label: "Full Payment" },
  { value: "EMI - 12 Months", label: "EMI – 12 Months" },
  { value: "EMI - 24 Months", label: "EMI – 24 Months" },
  { value: "EMI - 36 Months", label: "EMI – 36 Months" },
  { value: "Bank Loan", label: "Bank Loan" }
];
function inputCls(hasError) {
  return `w-full px-4 py-3 rounded-lg text-[#f5f5f5] placeholder-[#6b7280] text-sm outline-none transition-all duration-200 focus:ring-2 ${hasError ? "border border-red-500 bg-[#1a0f0f] focus:ring-red-500/40" : "border border-[#374151] bg-[#0f0f1e] focus:border-[#FFD700] focus:ring-[#FFD700]/20"}`;
}
function FieldError({ msg }) {
  if (!msg) return null;
  return /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-1 text-xs text-red-400", children: msg });
}
function Label({
  children,
  required,
  htmlFor
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "label",
    {
      htmlFor,
      className: "block text-xs font-semibold uppercase tracking-widest text-[#9ca3af] mb-2",
      children: [
        children,
        required && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[#FFD700] ml-1", children: "*" })
      ]
    }
  );
}
function validate(form) {
  const errors = {};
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
function BuyerForm() {
  const navigate = useNavigate();
  const { selectedVehicle, selectedPrice } = useVehicle();
  const [step, setStep] = reactExports.useState(1);
  const [paymentTab, setPaymentTab] = reactExports.useState("upi");
  const [payLoading, setPayLoading] = reactExports.useState(false);
  const [txnId] = reactExports.useState(
    () => `RANUN-${Math.floor(1e7 + Math.random() * 9e7)}`
  );
  const [selectedBank, setSelectedBank] = reactExports.useState("");
  const [form, setForm] = reactExports.useState({
    fullName: "",
    email: "",
    phone: "",
    vehicleInterest: selectedVehicle || "",
    address: "",
    financingOption: "",
    tradeIn: ""
  });
  const [errors, setErrors] = reactExports.useState({});
  const [touched, setTouched] = reactExports.useState({});
  const [card, setCard] = reactExports.useState({
    number: "",
    expiry: "",
    cvv: "",
    name: ""
  });
  const [upiId, setUpiId] = reactExports.useState("");
  function handleChange(field, value) {
    const updated = { ...form, [field]: value };
    setForm(updated);
    if (touched[field]) {
      const errs = validate(updated);
      setErrors((prev) => ({
        ...prev,
        [field]: errs[field]
      }));
    }
  }
  function handleBlur(field) {
    setTouched((prev) => ({ ...prev, [field]: true }));
    const errs = validate(form);
    setErrors((prev) => ({
      ...prev,
      [field]: errs[field]
    }));
  }
  function handleSubmit() {
    const allTouched = Object.fromEntries(
      Object.keys(form).map((k) => [k, true])
    );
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
  function formatCardNumber(val) {
    return val.replace(/\D/g, "").slice(0, 16).replace(/(\d{4})/g, "$1 ").trim();
  }
  function formatExpiry(val) {
    const d = val.replace(/\D/g, "").slice(0, 4);
    if (d.length >= 3) return `${d.slice(0, 2)}/${d.slice(2)}`;
    return d;
  }
  if (step === "success") {
    return /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        className: "min-h-[80vh] flex items-center justify-center px-4 py-16",
        style: { backgroundColor: "#0a0a1a" },
        children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            className: "w-full max-w-md rounded-2xl p-10 text-center",
            style: {
              background: "linear-gradient(135deg, #0f0f1e 0%, #141430 100%)",
              border: "1px solid #2a2a50"
            },
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "div",
                {
                  className: "w-24 h-24 rounded-full flex items-center justify-center mx-auto mb-6 animate-bounce",
                  style: {
                    background: "linear-gradient(135deg, #059669 0%, #10b981 100%)",
                    boxShadow: "0 0 40px rgba(16,185,129,0.4)"
                  },
                  children: /* @__PURE__ */ jsxRuntimeExports.jsx(Check, { className: "w-12 h-12 text-white", strokeWidth: 3 })
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "h2",
                {
                  className: "text-3xl font-bold mb-3",
                  style: {
                    fontFamily: "'Playfair Display', serif",
                    color: "#f5f5f5"
                  },
                  children: "Payment Initiated Successfully!"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-[#9ca3af] text-sm leading-relaxed mb-6", children: [
                "Your inquiry for",
                " ",
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { color: "#FFD700" }, className: "font-semibold", children: form.vehicleInterest }),
                " ",
                "has been submitted. Our team will contact you within 24 hours."
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "div",
                {
                  className: "rounded-lg px-4 py-3 mb-8 text-sm",
                  style: { background: "#0a0a18", border: "1px solid #2a2a50" },
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[#6b7280] text-xs uppercase tracking-widest", children: "Transaction ID" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "p",
                      {
                        className: "font-mono font-bold mt-1",
                        style: { color: "#FFD700" },
                        children: txnId
                      }
                    )
                  ]
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "button",
                {
                  type: "button",
                  onClick: () => navigate({ to: "/vehicles" }),
                  className: "w-full py-4 rounded-xl font-semibold text-[#0f0f1e] text-sm tracking-widest uppercase transition-all duration-200 hover:opacity-90 hover:scale-[1.02]",
                  style: {
                    background: "linear-gradient(135deg, #FFD700 0%, #FFA500 100%)"
                  },
                  "data-ocid": "success.back_to_vehicles_button",
                  children: "Back to Vehicles"
                }
              )
            ]
          }
        )
      }
    );
  }
  if (step === 2) {
    return /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        className: "min-h-screen px-4 py-16",
        style: { backgroundColor: "#0a0a1a" },
        children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-2xl mx-auto", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-10", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "button",
              {
                type: "button",
                onClick: () => setStep(1),
                className: "flex items-center gap-2 text-sm text-[#9ca3af] hover:text-[#FFD700] transition-colors duration-200 mb-6",
                "data-ocid": "payment.back_button",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronLeft, { className: "w-4 h-4" }),
                  " Edit Buyer Details"
                ]
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "h1",
              {
                className: "text-4xl font-bold",
                style: {
                  fontFamily: "'Playfair Display', serif",
                  color: "#f5f5f5"
                },
                children: [
                  "Complete ",
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { color: "#FFD700" }, children: "Payment" })
                ]
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[#6b7280] mt-2 text-sm", children: "Review your order and complete the secure transaction" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              className: "rounded-2xl p-6 mb-6",
              style: { background: "#0f0f1e", border: "1px solid #2a2a50" },
              "data-ocid": "payment.order_summary",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "h3",
                  {
                    className: "text-xs uppercase tracking-widest font-bold mb-5",
                    style: { color: "#FFD700" },
                    children: "Order Summary"
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-3 text-sm", children: [
                  [
                    { label: "Vehicle", value: form.vehicleInterest },
                    { label: "Financing", value: form.financingOption },
                    { label: "Base Amount", value: selectedPrice || "₹0" },
                    { label: "Processing Fee", value: "₹500" }
                  ].map((row) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    "div",
                    {
                      className: "flex justify-between items-center",
                      children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[#6b7280]", children: row.label }),
                        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[#f5f5f5] font-medium", children: row.value })
                      ]
                    },
                    row.label
                  )),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    "div",
                    {
                      className: "border-t pt-3 mt-3 flex justify-between items-center",
                      style: { borderColor: "#2a2a50" },
                      children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-bold text-[#f5f5f5]", children: "Total" }),
                        /* @__PURE__ */ jsxRuntimeExports.jsx(
                          "span",
                          {
                            className: "text-xl font-bold",
                            style: { color: "#FFD700" },
                            children: selectedPrice ? `${selectedPrice} + ₹500` : "₹500"
                          }
                        )
                      ]
                    }
                  )
                ] })
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              className: "rounded-2xl overflow-hidden",
              style: {
                background: "#0f0f1e",
                border: "1px solid #2a2a50",
                boxShadow: "0 20px 60px rgba(0,0,0,0.5)"
              },
              "data-ocid": "payment.widget",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "div",
                  {
                    className: "px-6 py-4 flex items-center justify-between",
                    style: {
                      background: "#141430",
                      borderBottom: "1px solid #2a2a50"
                    },
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(
                          "span",
                          {
                            className: "text-xl font-black tracking-tight",
                            style: { color: "#528FF0" },
                            children: "razorpay"
                          }
                        ),
                        /* @__PURE__ */ jsxRuntimeExports.jsxs(
                          "div",
                          {
                            className: "flex items-center gap-1 px-2 py-0.5 rounded text-xs font-semibold",
                            style: {
                              background: "rgba(82,143,240,0.15)",
                              color: "#528FF0",
                              border: "1px solid rgba(82,143,240,0.3)"
                            },
                            children: [
                              /* @__PURE__ */ jsxRuntimeExports.jsx(ShieldCheck, { className: "w-3 h-3" }),
                              " Secure Payment"
                            ]
                          }
                        )
                      ] }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-lg font-bold text-[#f5f5f5]", children: selectedPrice ? `${selectedPrice} + ₹500` : "₹500" })
                    ]
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex", style: { borderBottom: "1px solid #2a2a50" }, children: [
                  ["upi", /* @__PURE__ */ jsxRuntimeExports.jsx(Smartphone, { className: "w-4 h-4" }, "upi"), "UPI"],
                  [
                    "cards",
                    /* @__PURE__ */ jsxRuntimeExports.jsx(CreditCard, { className: "w-4 h-4" }, "cards"),
                    "Cards"
                  ],
                  [
                    "netbanking",
                    /* @__PURE__ */ jsxRuntimeExports.jsx(Building2, { className: "w-4 h-4" }, "nb"),
                    "Net Banking"
                  ]
                ].map(([tab, icon, label]) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "button",
                  {
                    type: "button",
                    onClick: () => setPaymentTab(tab),
                    className: "flex-1 flex items-center justify-center gap-2 py-3.5 text-sm font-semibold transition-all duration-200",
                    style: {
                      color: paymentTab === tab ? "#528FF0" : "#6b7280",
                      borderBottom: paymentTab === tab ? "2px solid #528FF0" : "2px solid transparent",
                      background: paymentTab === tab ? "rgba(82,143,240,0.06)" : "transparent"
                    },
                    "data-ocid": `payment.tab_${tab}`,
                    children: [
                      icon,
                      " ",
                      label
                    ]
                  },
                  tab
                )) }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "px-6 py-6", children: [
                  paymentTab === "upi" && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-5", "data-ocid": "payment.upi_panel", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "payment-upi", children: "UPI ID" }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "input",
                        {
                          type: "text",
                          id: "payment-upi",
                          className: inputCls(),
                          placeholder: "yourname@upi",
                          value: upiId,
                          onChange: (e) => setUpiId(e.target.value)
                        }
                      )
                    ] }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-wrap gap-3", children: ["GPay", "PhonePe", "BHIM", "Paytm"].map((app) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "span",
                      {
                        className: "px-4 py-2 rounded-lg text-sm font-bold cursor-pointer transition-all duration-200 hover:scale-105",
                        style: {
                          background: "#141430",
                          border: "1px solid #2a2a50",
                          color: "#f5f5f5"
                        },
                        children: app
                      },
                      app
                    )) }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "button",
                      {
                        type: "button",
                        onClick: handlePay,
                        disabled: payLoading,
                        className: "w-full py-4 rounded-xl font-bold text-white text-sm tracking-widest uppercase transition-all duration-200 hover:opacity-90 disabled:opacity-60 flex items-center justify-center gap-2",
                        style: {
                          background: "linear-gradient(135deg, #528FF0 0%, #3a6fd8 100%)"
                        },
                        "data-ocid": "payment.upi_pay_button",
                        children: payLoading ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsx(LoaderCircle, { className: "w-5 h-5 animate-spin" }),
                          " ",
                          "Processing..."
                        ] }) : "Verify & Pay"
                      }
                    )
                  ] }),
                  paymentTab === "cards" && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-4", "data-ocid": "payment.cards_panel", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "payment-card-number", children: "Card Number" }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "input",
                        {
                          type: "text",
                          id: "payment-card-number",
                          className: inputCls(),
                          placeholder: "0000 0000 0000 0000",
                          value: card.number,
                          onChange: (e) => setCard((p) => ({
                            ...p,
                            number: formatCardNumber(e.target.value)
                          })),
                          maxLength: 19
                        }
                      )
                    ] }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 gap-4", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "payment-card-expiry", children: "Expiry" }),
                        /* @__PURE__ */ jsxRuntimeExports.jsx(
                          "input",
                          {
                            type: "text",
                            id: "payment-card-expiry",
                            className: inputCls(),
                            placeholder: "MM/YY",
                            value: card.expiry,
                            onChange: (e) => setCard((p) => ({
                              ...p,
                              expiry: formatExpiry(e.target.value)
                            })),
                            maxLength: 5
                          }
                        )
                      ] }),
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "payment-card-cvv", children: "CVV" }),
                        /* @__PURE__ */ jsxRuntimeExports.jsx(
                          "input",
                          {
                            type: "password",
                            id: "payment-card-cvv",
                            className: inputCls(),
                            placeholder: "\\u2022\\u2022\\u2022",
                            value: card.cvv,
                            onChange: (e) => setCard((p) => ({
                              ...p,
                              cvv: e.target.value.replace(/\D/g, "").slice(0, 4)
                            })),
                            maxLength: 4
                          }
                        )
                      ] })
                    ] }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "payment-card-name", children: "Name on Card" }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "input",
                        {
                          type: "text",
                          id: "payment-card-name",
                          className: inputCls(),
                          placeholder: "As printed on card",
                          value: card.name,
                          onChange: (e) => setCard((p) => ({ ...p, name: e.target.value }))
                        }
                      )
                    ] }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "button",
                      {
                        type: "button",
                        onClick: handlePay,
                        disabled: payLoading,
                        className: "w-full py-4 rounded-xl font-bold text-white text-sm tracking-widest uppercase transition-all duration-200 hover:opacity-90 disabled:opacity-60 flex items-center justify-center gap-2",
                        style: {
                          background: "linear-gradient(135deg, #528FF0 0%, #3a6fd8 100%)"
                        },
                        "data-ocid": "payment.cards_pay_button",
                        children: payLoading ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsx(LoaderCircle, { className: "w-5 h-5 animate-spin" }),
                          " ",
                          "Processing..."
                        ] }) : `Pay ${selectedPrice ? `${selectedPrice} + ₹500` : "₹500"}`
                      }
                    )
                  ] }),
                  paymentTab === "netbanking" && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-5", "data-ocid": "payment.netbanking_panel", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "payment-bank", children: "Select Bank" }),
                      /* @__PURE__ */ jsxRuntimeExports.jsxs(
                        "select",
                        {
                          id: "payment-bank",
                          className: inputCls(),
                          value: selectedBank,
                          onChange: (e) => setSelectedBank(e.target.value),
                          children: [
                            /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "", disabled: true, children: "Choose your bank\\u2026" }),
                            BANKS.map((b) => /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: b, children: b }, b))
                          ]
                        }
                      )
                    ] }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "button",
                      {
                        type: "button",
                        onClick: handlePay,
                        disabled: payLoading,
                        className: "w-full py-4 rounded-xl font-bold text-white text-sm tracking-widest uppercase transition-all duration-200 hover:opacity-90 disabled:opacity-60 flex items-center justify-center gap-2",
                        style: {
                          background: "linear-gradient(135deg, #528FF0 0%, #3a6fd8 100%)"
                        },
                        "data-ocid": "payment.netbanking_pay_button",
                        children: payLoading ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsx(LoaderCircle, { className: "w-5 h-5 animate-spin" }),
                          " ",
                          "Processing..."
                        ] }) : "Proceed to Bank"
                      }
                    )
                  ] })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "div",
                  {
                    className: "px-6 py-3 flex items-center justify-center gap-2 text-xs",
                    style: {
                      background: "#0a0a18",
                      borderTop: "1px solid #2a2a50",
                      color: "#4b5563"
                    },
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(Lock, { className: "w-3.5 h-3.5" }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "100% Secure \\u00B7 256-bit SSL Encrypted" })
                    ]
                  }
                )
              ]
            }
          )
        ] })
      }
    );
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "div",
    {
      className: "min-h-screen px-4 py-16",
      style: { backgroundColor: "#0a0a1a" },
      children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-2xl mx-auto", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-10", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "p",
            {
              className: "text-xs uppercase tracking-widest font-bold mb-2",
              style: { color: "#FFD700" },
              children: "Ranun Cars"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "h1",
            {
              className: "text-4xl font-bold leading-tight",
              style: {
                fontFamily: "'Playfair Display', serif",
                color: "#f5f5f5"
              },
              children: [
                "Vehicle Inquiry",
                " ",
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { color: "#FFD700" }, children: "& Purchase" })
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[#6b7280] mt-2 text-sm", children: "Fill in your details to inquire or purchase your dream vehicle" })
        ] }),
        selectedVehicle && /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            className: "rounded-xl px-5 py-4 mb-8 flex items-center gap-3",
            style: {
              background: "linear-gradient(135deg, rgba(255,215,0,0.08) 0%, rgba(255,165,0,0.05) 100%)",
              border: "1px solid rgba(255,215,0,0.3)"
            },
            "data-ocid": "form.vehicle_banner",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "div",
                {
                  className: "w-2 h-2 rounded-full flex-shrink-0",
                  style: { background: "#FFD700" }
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[#9ca3af]", children: "Inquiring about: " }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-bold", style: { color: "#FFD700" }, children: selectedVehicle })
              ] })
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            className: "rounded-2xl p-8 space-y-6",
            style: { background: "#0f0f1e", border: "1px solid #2a2a50" },
            "data-ocid": "buyer.form",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { required: true, htmlFor: "buyer-fullname", children: "Full Name" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "input",
                  {
                    type: "text",
                    id: "buyer-fullname",
                    className: inputCls(!!errors.fullName),
                    placeholder: "e.g. Rajesh Kumar",
                    value: form.fullName,
                    onChange: (e) => handleChange("fullName", e.target.value),
                    onBlur: () => handleBlur("fullName")
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(FieldError, { msg: errors.fullName })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { required: true, htmlFor: "buyer-email", children: "Email Address" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "input",
                  {
                    type: "email",
                    id: "buyer-email",
                    className: inputCls(!!errors.email),
                    placeholder: "you@example.com",
                    value: form.email,
                    onChange: (e) => handleChange("email", e.target.value),
                    onBlur: () => handleBlur("email")
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(FieldError, { msg: errors.email })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { required: true, htmlFor: "buyer-phone", children: "Phone Number" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "input",
                  {
                    type: "tel",
                    id: "buyer-phone",
                    className: inputCls(!!errors.phone),
                    placeholder: "10-digit Indian mobile (e.g. 9876543210)",
                    value: form.phone,
                    onChange: (e) => handleChange(
                      "phone",
                      e.target.value.replace(/\D/g, "").slice(0, 10)
                    ),
                    onBlur: () => handleBlur("phone")
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(FieldError, { msg: errors.phone })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { required: true, htmlFor: "buyer-vehicle", children: "Vehicle Interest" }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "select",
                  {
                    id: "buyer-vehicle",
                    className: inputCls(!!errors.vehicleInterest),
                    value: form.vehicleInterest,
                    onChange: (e) => handleChange("vehicleInterest", e.target.value),
                    onBlur: () => handleBlur("vehicleInterest"),
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "", disabled: true, children: "Select a vehicle\\u2026" }),
                      POPULAR_VEHICLES.map((v) => /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: v, children: v }, v))
                    ]
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(FieldError, { msg: errors.vehicleInterest })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { required: true, htmlFor: "buyer-address", children: "Address" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "textarea",
                  {
                    id: "buyer-address",
                    rows: 3,
                    className: `${inputCls(!!errors.address)} resize-none`,
                    placeholder: "House no., Street, City, State, Pincode",
                    value: form.address,
                    onChange: (e) => handleChange("address", e.target.value),
                    onBlur: () => handleBlur("address")
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(FieldError, { msg: errors.address })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { required: true, htmlFor: "buyer-financing", children: "Financing Option" }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "select",
                  {
                    id: "buyer-financing",
                    className: inputCls(!!errors.financingOption),
                    value: form.financingOption,
                    onChange: (e) => handleChange("financingOption", e.target.value),
                    onBlur: () => handleBlur("financingOption"),
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "", disabled: true, children: "Select financing option\\u2026" }),
                      FINANCING_OPTIONS.map((o) => /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: o.value, children: o.label }, o.value))
                    ]
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(FieldError, { msg: errors.financingOption })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs(Label, { children: [
                  "Trade-In Details",
                  " ",
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[#4b5563] normal-case font-normal", children: "(optional)" })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "textarea",
                  {
                    id: "buyer-tradein",
                    rows: 3,
                    className: `${inputCls()} resize-none`,
                    placeholder: "Do you have a vehicle to trade in? Describe make, model, year, and condition\\u2026",
                    value: form.tradeIn,
                    onChange: (e) => handleChange("tradeIn", e.target.value)
                  }
                )
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "button",
                {
                  type: "button",
                  onClick: handleSubmit,
                  className: "w-full py-4 rounded-xl font-bold text-[#0f0f1e] text-sm tracking-widest uppercase transition-all duration-200 hover:opacity-90 hover:scale-[1.01] active:scale-[0.99] mt-2",
                  style: {
                    background: "linear-gradient(135deg, #FFD700 0%, #FFA500 100%)",
                    boxShadow: "0 4px 24px rgba(255,215,0,0.3)"
                  },
                  "data-ocid": "buyer.submit_button",
                  children: "Proceed to Payment"
                }
              )
            ]
          }
        )
      ] })
    }
  );
}
export {
  BuyerForm as default
};
