"use client";

import { useState } from "react";

export default function BookingForm() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitted(true);
  }

  return (
    <form className="booking" onSubmit={handleSubmit}>
      <div className="form-row">
        <div className="field">
          <label htmlFor="name">Your name</label>
          <input
            id="name"
            required
            type="text"
            placeholder="Juan dela Cruz"
          />
        </div>
        <div className="field">
          <label htmlFor="email">Email</label>
          <input
            id="email"
            required
            type="email"
            placeholder="juan@crispinadive.ph"
          />
        </div>
      </div>

      <div className="form-row">
        <div className="field">
          <label htmlFor="date">Preferred date</label>
          <input id="date" required type="date" />
        </div>
        <div className="field">
          <label htmlFor="guests">Guests</label>
          <select id="guests">
            <option>1 guest</option>
            <option>2 guests</option>
            <option>3 guests</option>
            <option>4 guests</option>
            <option>5+ guests</option>
          </select>
        </div>
      </div>

      <div className="field full">
        <label htmlFor="package">Package</label>
        <select id="package">
          <option>Day Trip — Island hopping (₱2,400)</option>
          <option defaultValue="selected">
            Full Package — 3 days, 6 dives (₱14,800)
          </option>
          <option>License Course — PADI Open Water (₱22,500)</option>
          <option>Custom — talk to us first</option>
        </select>
      </div>

      <div className="field full">
        <label htmlFor="notes">Anything we should know?</label>
        <textarea
          id="notes"
          rows={3}
          placeholder="Cert level, allergies, gear sizes, special requests…"
        />
      </div>

      <button className="form-submit" type="submit" disabled={submitted}>
        {submitted ? (
          "Request sent ✓"
        ) : (
          <>
            Send booking request
            <svg
              className="arrow"
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M5 12h14" />
              <path d="m12 5 7 7-7 7" />
            </svg>
          </>
        )}
      </button>

      <div className="form-foot">
        No deposit until we confirm · cancel up to 24h before
      </div>

      {submitted && (
        <div className="form-success on">
          Thanks — we got it. We&apos;ll reply within 12 hours with a
          confirmation and a packing list.
        </div>
      )}
    </form>
  );
}
