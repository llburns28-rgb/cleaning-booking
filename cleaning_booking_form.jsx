import { useState } from "react";

const STEPS = [
  { id: "contact", label: "Contact & Location" },
  { id: "apartment", label: "Apartment Details" },
  { id: "scheduling", label: "Scheduling" },
  { id: "access", label: "Building Access" },
  { id: "parking", label: "Parking" },
  { id: "extras", label: "Extras" },
];

const initialForm = {
  // Contact & location
  firstName: "",
  lastName: "",
  email: "",
  phone: "",
  university: "",
  address: "",
  // Apartment
  bedrooms: 1,
  bathrooms: 1,
  floor: "",
  unitNumber: "",
  pets: "",
  cleanType: "",
  // Scheduling
  cleanDate: "",
  cleanTime: "",
  homeStatus: "",
  // Access
  entryMethod: "",
  keyDetails: "",
  lockboxDetails: "",
  keypadDetails: "",
  intercomCode: "",
  elevator: "",
  // Parking
  parking: "",
  visitorDetails: "",
  garageDetails: "",
  noParking: "",
  // Extras
  addOns: [],
  productPref: "",
  allergies: "",
  notes: "",
};

const UNIVERSITIES = [
  "University of North Texas (UNT)",
  "Texas Woman's University (TWU)",
  "Texas A&M University",
  "University of Texas at Austin",
  "Texas Christian University (TCU)",
  "Other",
];

const CLEAN_TYPES = ["Standard clean", "Deep clean", "Move-in / move-out", "Post-construction"];
const TIME_SLOTS = ["8:00 AM", "9:00 AM", "10:00 AM", "11:00 AM", "12:00 PM", "1:00 PM", "2:00 PM", "3:00 PM", "4:00 PM", "5:00 PM"];
const ADD_ONS = ["Inside fridge", "Inside oven", "Laundry (wash & fold)", "Inside cabinets", "Balcony / patio", "Windows (interior)", "Garage"];

function Field({ label, required, hint, children, error }) {
  return (
    <div style={{ marginBottom: "18px" }}>
      <label style={{ display: "block", fontSize: "13px", fontWeight: "600", color: "#374151", marginBottom: "6px" }}>
        {label}{required && <span style={{ color: "#ef4444", marginLeft: "2px" }}>*</span>}
        {hint && <span style={{ fontWeight: 400, color: "#9ca3af", marginLeft: "6px", fontSize: "12px" }}>{hint}</span>}
      </label>
      {children}
      {error && <p style={{ marginTop: "4px", fontSize: "12px", color: "#ef4444", margin: "4px 0 0" }}>{error}</p>}
    </div>
  );
}

function Input({ value, onChange, placeholder, type = "text", ...rest }) {
  const [focused, setFocused] = useState(false);
  return (
    <input
      type={type}
      value={value}
      onChange={(e) => onChange(e.target.value)}
      placeholder={placeholder}
      onFocus={() => setFocused(true)}
      onBlur={() => setFocused(false)}
      style={{
        width: "100%", padding: "10px 12px", borderRadius: "8px",
        border: `1.5px solid ${focused ? "#2563eb" : "#e2e8f0"}`,
        boxShadow: focused ? "0 0 0 3px #dbeafe" : "none",
        fontSize: "14px", color: "#111827", outline: "none",
        boxSizing: "border-box", fontFamily: "inherit", background: "#fff",
        transition: "border-color 0.15s, box-shadow 0.15s",
      }}
      {...rest}
    />
  );
}

function Select({ value, onChange, children, ...rest }) {
  const [focused, setFocused] = useState(false);
  return (
    <select
      value={value}
      onChange={(e) => onChange(e.target.value)}
      onFocus={() => setFocused(true)}
      onBlur={() => setFocused(false)}
      style={{
        width: "100%", padding: "10px 12px", borderRadius: "8px",
        border: `1.5px solid ${focused ? "#2563eb" : "#e2e8f0"}`,
        boxShadow: focused ? "0 0 0 3px #dbeafe" : "none",
        fontSize: "14px", color: value ? "#111827" : "#9ca3af", outline: "none",
        boxSizing: "border-box", fontFamily: "inherit", background: "#fff",
        transition: "border-color 0.15s", appearance: "none",
        backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 24 24' fill='none' stroke='%239ca3af' stroke-width='2'%3E%3Cpath d='M6 9l6 6 6-6'/%3E%3C/svg%3E")`,
        backgroundRepeat: "no-repeat", backgroundPosition: "right 12px center", paddingRight: "32px",
      }}
      {...rest}
    >
      {children}
    </select>
  );
}

function Counter({ label, value, onChange }) {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
      <button type="button" onClick={() => onChange(Math.max(0, value - 1))}
        style={{ width: "32px", height: "32px", borderRadius: "50%", border: "1.5px solid #e2e8f0", background: "#fff", fontSize: "18px", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", color: "#374151", flexShrink: 0 }}>−</button>
      <span style={{ fontSize: "18px", fontWeight: "600", color: "#111827", minWidth: "24px", textAlign: "center" }}>{value}</span>
      <button type="button" onClick={() => onChange(value + 1)}
        style={{ width: "32px", height: "32px", borderRadius: "50%", border: "1.5px solid #e2e8f0", background: "#fff", fontSize: "18px", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", color: "#374151", flexShrink: 0 }}>+</button>
      <span style={{ fontSize: "13px", color: "#6b7280" }}>{label}</span>
    </div>
  );
}

function RadioGroup({ name, options, value, onChange }) {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
      {options.map((opt) => {
        const optVal = typeof opt === "string" ? opt : opt.value;
        const optLabel = typeof opt === "string" ? opt : opt.label;
        const selected = value === optVal;
        return (
          <label key={optVal} style={{ display: "flex", alignItems: "center", gap: "10px", cursor: "pointer", padding: "9px 12px", borderRadius: "8px", border: `1.5px solid ${selected ? "#2563eb" : "#e2e8f0"}`, background: selected ? "#eff6ff" : "#fff", transition: "all 0.15s" }}>
            <input type="radio" name={name} value={optVal} checked={selected} onChange={() => onChange(optVal)}
              style={{ accentColor: "#2563eb", width: "15px", height: "15px", flexShrink: 0 }} />
            <span style={{ fontSize: "13px", color: selected ? "#1d4ed8" : "#374151", fontWeight: selected ? "500" : "400" }}>{optLabel}</span>
          </label>
        );
      })}
    </div>
  );
}

function CheckboxGroup({ options, value, onChange }) {
  const toggle = (opt) => {
    const next = value.includes(opt) ? value.filter((v) => v !== opt) : [...value, opt];
    onChange(next);
  };
  return (
    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "8px" }}>
      {options.map((opt) => {
        const checked = value.includes(opt);
        return (
          <label key={opt} style={{ display: "flex", alignItems: "center", gap: "8px", cursor: "pointer", padding: "9px 12px", borderRadius: "8px", border: `1.5px solid ${checked ? "#2563eb" : "#e2e8f0"}`, background: checked ? "#eff6ff" : "#fff", transition: "all 0.15s" }}>
            <input type="checkbox" checked={checked} onChange={() => toggle(opt)} style={{ accentColor: "#2563eb", width: "14px", height: "14px", flexShrink: 0 }} />
            <span style={{ fontSize: "13px", color: checked ? "#1d4ed8" : "#374151", fontWeight: checked ? "500" : "400" }}>{opt}</span>
          </label>
        );
      })}
    </div>
  );
}

function StepDots({ steps, current }) {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: "6px", justifyContent: "center", marginBottom: "28px" }}>
      {steps.map((s, i) => (
        <div key={s.id} style={{
          width: i === current ? "28px" : "8px", height: "8px", borderRadius: "99px",
          background: i <= current ? "#2563eb" : "#e2e8f0",
          opacity: i < current ? 0.45 : 1, transition: "all 0.3s",
        }} />
      ))}
    </div>
  );
}

export default function BookingForm() {
  const [step, setStep] = useState(0);
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [submitError, setSubmitError] = useState("");

  const set = (key) => (val) => {
    setForm((f) => ({ ...f, [key]: val }));
    setErrors((e) => ({ ...e, [key]: "" }));
  };

  function validate() {
    const e = {};
    if (step === 0) {
      if (!form.firstName.trim()) e.firstName = "Required";
      if (!form.lastName.trim()) e.lastName = "Required";
      if (!form.email.trim()) e.email = "Required";
      else if (!/\S+@\S+\.\S+/.test(form.email)) e.email = "Enter a valid email";
      if (!form.phone.trim()) e.phone = "Required";
      if (!form.address.trim()) e.address = "Required";
    }
    if (step === 1) {
      if (!form.pets) e.pets = "Required";
      if (!form.cleanType) e.cleanType = "Required";
    }
    if (step === 2) {
      if (!form.cleanDate) e.cleanDate = "Required";
      if (!form.cleanTime) e.cleanTime = "Required";
      if (!form.homeStatus) e.homeStatus = "Required";
    }
    if (step === 3) {
      if (!form.entryMethod) e.entryMethod = "Required";
    }
    if (step === 4) {
      if (!form.parking) e.parking = "Required";
    }
    setErrors(e);
    return Object.keys(e).length === 0;
  }

  async function handleNext() {
    if (!validate()) return;
    if (step < STEPS.length - 1) { setStep((s) => s + 1); return; }
    setSubmitting(true);
    setSubmitError("");
    try {
      const prompt = `Use the notion-create-pages MCP tool to create a page in the Notion database with data_source_id "ea647e71-e218-4610-bff9-245c35553aab".

Set these properties:
- "Client Name" (title): "${form.firstName} ${form.lastName}"
- "Email": "${form.email}"
- "Phone": "${form.phone}"
- "Address": "${form.address}${form.unitNumber ? ", Unit " + form.unitNumber : ""}${form.floor ? ", Floor " + form.floor : ""}"
- "Apartment / Unit Number": "${form.unitNumber}"
- "Bedrooms": ${form.bedrooms}
- "Bathrooms": ${form.bathrooms}
- "Clean Type": "${form.cleanType}"
- "date:Preferred Date:start": "${form.cleanDate}"
- "date:Preferred Date:is_datetime": 0
- "Preferred Time": "${form.cleanTime}"
- "Building Entry Method": "${form.entryMethod}"
- "Entry Code or Instructions": "${[form.keyDetails, form.lockboxDetails, form.keypadDetails, form.intercomCode].filter(Boolean).join("; ")}"
- "Parking": "${form.parking}"
- "Special Instructions": "${["Pets: " + form.pets, "Will be home: " + form.homeStatus, "Elevator: " + form.elevator, "Add-ons: " + form.addOns.join(", "), "Products: " + form.productPref, "Allergies: " + form.allergies, form.notes].filter(s => s && !s.endsWith(": ")).join(" | ")}"
- "Booking Status": "New"

Parent: { "type": "data_source_id", "data_source_id": "ea647e71-e218-4610-bff9-245c35553aab" }

Reply only: {"ok":true} on success.`;

      const res = await fetch("https://api.anthropic.com/v1/messages", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          model: "claude-sonnet-4-6", max_tokens: 1000,
          mcp_servers: [{ type: "url", url: "https://mcp.notion.com/mcp", name: "notion" }],
          messages: [{ role: "user", content: prompt }],
        }),
      });
      const data = await res.json();
      const toolUsed = data.content?.some((b) => b.type === "mcp_tool_use" || b.type === "mcp_tool_result");
      const text = (data.content || []).filter((b) => b.type === "text").map((b) => b.text).join("");
      if (toolUsed || text.includes('"ok":true') || (text.length > 5 && !text.toLowerCase().includes("fail"))) {
        setSubmitted(true);
      } else { setSubmitError("Something went wrong. Please try again."); }
    } catch { setSubmitError("Network error. Please try again."); }
    finally { setSubmitting(false); }
  }

  if (submitted) {
    return (
      <div style={{ minHeight: "100vh", background: "linear-gradient(135deg, #f0f9ff 0%, #e0f2fe 100%)", display: "flex", alignItems: "center", justifyContent: "center", padding: "24px", fontFamily: "'Inter', -apple-system, sans-serif" }}>
        <div style={{ background: "#fff", borderRadius: "20px", padding: "48px 40px", maxWidth: "460px", width: "100%", textAlign: "center", boxShadow: "0 20px 60px rgba(0,0,0,0.08)" }}>
          <div style={{ fontSize: "56px", marginBottom: "16px" }}>✅</div>
          <h2 style={{ margin: "0 0 8px", fontSize: "24px", fontWeight: "700", color: "#111827" }}>Booking received!</h2>
          <p style={{ margin: "0 0 24px", color: "#6b7280", fontSize: "15px", lineHeight: 1.6 }}>
            Thanks, <strong>{form.firstName}</strong>! We'll confirm your booking at <strong>{form.email}</strong> shortly.
          </p>
          <div style={{ background: "#f0fdf4", border: "1px solid #bbf7d0", borderRadius: "12px", padding: "16px", textAlign: "left" }}>
            <div style={{ fontSize: "13px", color: "#166534", fontWeight: "600", marginBottom: "8px" }}>Summary</div>
            {[
              ["Name", `${form.firstName} ${form.lastName}`],
              ["Service", form.cleanType],
              ["Date", form.cleanDate],
              ["Time", form.cleanTime],
              ["Address", form.address],
            ].map(([k, v]) => v ? (
              <div key={k} style={{ display: "flex", justifyContent: "space-between", fontSize: "13px", padding: "3px 0" }}>
                <span style={{ color: "#6b7280" }}>{k}</span>
                <span style={{ fontWeight: "500", color: "#111827" }}>{v}</span>
              </div>
            ) : null)}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div style={{ minHeight: "100vh", background: "linear-gradient(135deg, #f0f9ff 0%, #e0f2fe 100%)", display: "flex", alignItems: "center", justifyContent: "center", padding: "24px", fontFamily: "'Inter', -apple-system, sans-serif" }}>
      <div style={{ width: "100%", maxWidth: "540px" }}>
        <div style={{ textAlign: "center", marginBottom: "28px" }}>
          <div style={{ fontSize: "32px", marginBottom: "8px" }}>🧹</div>
          <h1 style={{ margin: "0 0 6px", fontSize: "26px", fontWeight: "800", color: "#111827", letterSpacing: "-0.5px" }}>Book a clean</h1>
          <p style={{ margin: 0, color: "#6b7280", fontSize: "14px" }}>Step {step + 1} of {STEPS.length} — {STEPS[step].label}</p>
        </div>

        <StepDots steps={STEPS} current={step} />

        <div style={{ background: "#fff", borderRadius: "20px", padding: "32px", boxShadow: "0 20px 60px rgba(0,0,0,0.08)" }}>

          {/* STEP 0: Contact & Location */}
          {step === 0 && (
            <div>
              <h2 style={{ margin: "0 0 4px", fontSize: "18px", fontWeight: "700", color: "#111827" }}>Contact & location</h2>
              <p style={{ margin: "0 0 24px", color: "#9ca3af", fontSize: "13px" }}>So we can reach you and find your apartment</p>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "14px" }}>
                <Field label="First name" required error={errors.firstName}>
                  <Input value={form.firstName} onChange={set("firstName")} placeholder="Jane" />
                </Field>
                <Field label="Last name" required error={errors.lastName}>
                  <Input value={form.lastName} onChange={set("lastName")} placeholder="Smith" />
                </Field>
              </div>
              <Field label="Email address" required error={errors.email}>
                <Input type="email" value={form.email} onChange={set("email")} placeholder="jane@university.edu" />
              </Field>
              <Field label="Phone number" required error={errors.phone}>
                <Input type="tel" value={form.phone} onChange={set("phone")} placeholder="+1 (555) 000-0000" />
              </Field>
              <Field label="University / college" hint="(optional)">
                <Select value={form.university} onChange={set("university")}>
                  <option value="">Select your university…</option>
                  {UNIVERSITIES.map((u) => <option key={u}>{u}</option>)}
                </Select>
              </Field>
              <Field label="Full address" required error={errors.address}>
                <Input value={form.address} onChange={set("address")} placeholder="123 Campus Drive, Denton, TX" />
              </Field>
            </div>
          )}

          {/* STEP 1: Apartment Details */}
          {step === 1 && (
            <div>
              <h2 style={{ margin: "0 0 4px", fontSize: "18px", fontWeight: "700", color: "#111827" }}>Apartment details</h2>
              <p style={{ margin: "0 0 24px", color: "#9ca3af", fontSize: "13px" }}>Tell us about the space</p>
              <Field label="Bedrooms">
                <Counter label="bedrooms" value={form.bedrooms} onChange={set("bedrooms")} />
              </Field>
              <Field label="Bathrooms">
                <Counter label="bathrooms" value={form.bathrooms} onChange={set("bathrooms")} />
              </Field>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "14px" }}>
                <Field label="Unit number" hint="(optional)">
                  <Input value={form.unitNumber} onChange={set("unitNumber")} placeholder="Apt 4B" />
                </Field>
                <Field label="Floor" hint="(optional)">
                  <Input value={form.floor} onChange={set("floor")} placeholder="e.g. 3" />
                </Field>
              </div>
              <Field label="Pets at home?" required error={errors.pets}>
                <RadioGroup name="pets" value={form.pets} onChange={set("pets")} options={[
                  { value: "No pets", label: "No pets" },
                  { value: "Yes — will be secured", label: "Yes — will be secured during the clean" },
                  { value: "Yes — will be out", label: "Yes — will be out of the apartment" },
                ]} />
              </Field>
              <Field label="Type of clean" required error={errors.cleanType}>
                <RadioGroup name="cleanType" value={form.cleanType} onChange={set("cleanType")} options={CLEAN_TYPES} />
              </Field>
            </div>
          )}

          {/* STEP 2: Scheduling */}
          {step === 2 && (
            <div>
              <h2 style={{ margin: "0 0 4px", fontSize: "18px", fontWeight: "700", color: "#111827" }}>Scheduling</h2>
              <p style={{ margin: "0 0 24px", color: "#9ca3af", fontSize: "13px" }}>When would you like the clean?</p>
              <Field label="Preferred date" required error={errors.cleanDate}>
                <Input type="date" value={form.cleanDate} onChange={set("cleanDate")} min={new Date().toISOString().split("T")[0]} />
              </Field>
              <Field label="Preferred start time" required error={errors.cleanTime}>
                <Select value={form.cleanTime} onChange={set("cleanTime")}>
                  <option value="">Select a time…</option>
                  {TIME_SLOTS.map((t) => <option key={t}>{t}</option>)}
                </Select>
              </Field>
              <Field label="Will you be home during the clean?" required error={errors.homeStatus}>
                <RadioGroup name="homeStatus" value={form.homeStatus} onChange={set("homeStatus")} options={[
                  { value: "Yes, I'll be home", label: "Yes, I'll be home" },
                  { value: "No, I'll be out", label: "No, I'll be out" },
                  { value: "Not sure yet", label: "Not sure yet" },
                ]} />
              </Field>
            </div>
          )}

          {/* STEP 3: Building Access */}
          {step === 3 && (
            <div>
              <h2 style={{ margin: "0 0 4px", fontSize: "18px", fontWeight: "700", color: "#111827" }}>Building access</h2>
              <p style={{ margin: "0 0 24px", color: "#9ca3af", fontSize: "13px" }}>How will the cleaner get in?</p>
              <Field label="Entry method" required error={errors.entryMethod}>
                <RadioGroup name="entryMethod" value={form.entryMethod} onChange={(v) => { set("entryMethod")(v); set("keyDetails")(""); set("lockboxDetails")(""); set("keypadDetails")(""); }} options={[
                  { value: "I'll be home to let them in", label: "I'll be home to let them in" },
                  { value: "Key left with front desk / doorman", label: "Key left with front desk / doorman" },
                  { value: "Key in lockbox", label: "Key in lockbox" },
                  { value: "Keypad / fob code", label: "Keypad / fob code" },
                ]} />
              </Field>
              {form.entryMethod === "Key left with front desk / doorman" && (
                <Field label="Key pickup details">
                  <Input value={form.keyDetails} onChange={set("keyDetails")} placeholder="e.g. key at front desk, ask for Jane" />
                </Field>
              )}
              {form.entryMethod === "Key in lockbox" && (
                <Field label="Lockbox location & code">
                  <Input value={form.lockboxDetails} onChange={set("lockboxDetails")} placeholder="e.g. lockbox at front door, code: 1234" />
                </Field>
              )}
              {form.entryMethod === "Keypad / fob code" && (
                <Field label="Keypad / fob code">
                  <Input value={form.keypadDetails} onChange={set("keypadDetails")} placeholder="e.g. 5678#" />
                </Field>
              )}
              <Field label="Building access code or intercom number" hint="(optional)">
                <Input value={form.intercomCode} onChange={set("intercomCode")} placeholder="e.g. intercom #42, gate code 9900" />
              </Field>
              <Field label="Elevator available?">
                <RadioGroup name="elevator" value={form.elevator} onChange={set("elevator")} options={[
                  { value: "Yes", label: "Yes" },
                  { value: "No, stairs only", label: "No, stairs only" },
                ]} />
              </Field>
            </div>
          )}

          {/* STEP 4: Parking */}
          {step === 4 && (
            <div>
              <h2 style={{ margin: "0 0 4px", fontSize: "18px", fontWeight: "700", color: "#111827" }}>Parking</h2>
              <p style={{ margin: "0 0 24px", color: "#9ca3af", fontSize: "13px" }}>Where can the cleaner park?</p>
              <Field label="Parking situation" required error={errors.parking}>
                <RadioGroup name="parking" value={form.parking} onChange={(v) => { set("parking")(v); set("visitorDetails")(""); set("garageDetails")(""); set("noParking")(""); }} options={[
                  { value: "Free street parking", label: "Free street parking" },
                  { value: "Paid street parking", label: "Paid street parking (we'll reimburse)" },
                  { value: "Visitor spot available", label: "Visitor spot available" },
                  { value: "Parking garage", label: "Parking garage" },
                  { value: "No parking nearby", label: "No parking nearby" },
                ]} />
              </Field>
              {form.parking === "Visitor spot available" && (
                <Field label="Visitor spot details">
                  <Input value={form.visitorDetails} onChange={set("visitorDetails")} placeholder="e.g. spot #7, pass code needed" />
                </Field>
              )}
              {form.parking === "Parking garage" && (
                <Field label="Garage instructions">
                  <Input value={form.garageDetails} onChange={set("garageDetails")} placeholder="e.g. level B2, gate code 4321" />
                </Field>
              )}
              {form.parking === "No parking nearby" && (
                <Field label="Any alternative suggestions?">
                  <Input value={form.noParking} onChange={set("noParking")} placeholder="e.g. nearest lot is 2 blocks north" />
                </Field>
              )}
            </div>
          )}

          {/* STEP 5: Extras */}
          {step === 5 && (
            <div>
              <h2 style={{ margin: "0 0 4px", fontSize: "18px", fontWeight: "700", color: "#111827" }}>Extras & preferences</h2>
              <p style={{ margin: "0 0 24px", color: "#9ca3af", fontSize: "13px" }}>Almost done — a few finishing details</p>
              <Field label="Add-on services" hint="(optional, may affect price)">
                <CheckboxGroup options={ADD_ONS} value={form.addOns} onChange={set("addOns")} />
              </Field>
              <Field label="Cleaning product preference" hint="(optional)">
                <RadioGroup name="productPref" value={form.productPref} onChange={set("productPref")} options={[
                  { value: "Any products are fine", label: "Any products are fine" },
                  { value: "Eco-friendly / green products only", label: "Eco-friendly / green products only" },
                  { value: "I'll provide my own products", label: "I'll provide my own products" },
                ]} />
              </Field>
              <Field label="Allergies or product sensitivities" hint="(optional)">
                <Input value={form.allergies} onChange={set("allergies")} placeholder="e.g. no bleach, allergic to lavender…" />
              </Field>
              <Field label="Anything else we should know?" hint="(optional)">
                <textarea
                  value={form.notes}
                  onChange={(e) => set("notes")(e.target.value)}
                  placeholder="e.g. avoid the bedroom on the right, fragile items on the shelf, dog will be in a crate…"
                  rows={3}
                  style={{ width: "100%", padding: "10px 12px", borderRadius: "8px", border: "1.5px solid #e2e8f0", fontSize: "14px", color: "#111827", outline: "none", boxSizing: "border-box", fontFamily: "inherit", resize: "vertical", lineHeight: 1.5 }}
                  onFocus={(e) => { e.target.style.borderColor = "#2563eb"; e.target.style.boxShadow = "0 0 0 3px #dbeafe"; }}
                  onBlur={(e) => { e.target.style.borderColor = "#e2e8f0"; e.target.style.boxShadow = "none"; }}
                />
              </Field>
            </div>
          )}

          {submitError && (
            <div style={{ background: "#fef2f2", border: "1px solid #fecaca", borderRadius: "8px", padding: "12px", marginBottom: "16px", color: "#dc2626", fontSize: "13px" }}>
              {submitError}
            </div>
          )}

          <div style={{ display: "flex", gap: "12px", marginTop: "28px" }}>
            {step > 0 && (
              <button type="button" onClick={() => setStep((s) => s - 1)}
                style={{ flex: "0 0 auto", padding: "12px 20px", borderRadius: "10px", border: "1.5px solid #e2e8f0", background: "#fff", color: "#374151", fontSize: "14px", fontWeight: "500", cursor: "pointer" }}>
                ← Back
              </button>
            )}
            <button type="button" onClick={handleNext} disabled={submitting}
              style={{ flex: 1, padding: "12px 20px", borderRadius: "10px", border: "none", background: submitting ? "#93c5fd" : "#2563eb", color: "#fff", fontSize: "15px", fontWeight: "600", cursor: submitting ? "not-allowed" : "pointer", transition: "background 0.15s" }}>
              {submitting ? "Submitting…" : step === STEPS.length - 1 ? "Book my clean →" : "Continue →"}
            </button>
          </div>
        </div>

        <p style={{ textAlign: "center", marginTop: "16px", fontSize: "12px", color: "#9ca3af" }}>
          Your information is submitted directly to our booking system.
        </p>
      </div>
    </div>
  );
}
