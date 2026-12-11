import React, { useState } from "react";
import "./DataUnitConverter.css";

const DATA_UNITS = [
  { symbol: "mb", label: "Millibit (mb)", bits: 0.001 },
  { symbol: "b", label: "Bit (b)", bits: 1 },
  { symbol: "B", label: "Byte (B)", bits: 8 },
  { symbol: "kb", label: "Kilobit (kb)", bits: 1_000 },
  { symbol: "kB", label: "Kilobyte (kB)", bits: 8_000 },
  { symbol: "Kib", label: "Kibibit (Kib)", bits: 1_024 },
  { symbol: "KiB", label: "Kibibyte (KiB)", bits: 8_192 },
  { symbol: "Mb", label: "Megabit (Mb)", bits: 1_000_000 },
  { symbol: "MB", label: "Megabyte (MB)", bits: 8_000_000 },
  { symbol: "Mib", label: "Mebibit (Mib)", bits: 1_048_576 },
  { symbol: "MiB", label: "Mebibyte (MiB)", bits: 8_388_608 },
  { symbol: "Gb", label: "Gigabit (Gb)", bits: 1_000_000_000 },
  { symbol: "GB", label: "Gigabyte (GB)", bits: 8_000_000_000 },
  { symbol: "Gib", label: "Gibibit (Gib)", bits: 1_073_741_824 },
  { symbol: "GiB", label: "Gibibyte (GiB)", bits: 8_589_934_592 },
  { symbol: "Tb", label: "Terabit (Tb)", bits: 1_000_000_000_000 },
  { symbol: "TB", label: "Terabyte (TB)", bits: 8_000_000_000_000 },
  { symbol: "Tib", label: "Tebibit (Tib)", bits: 1_099_511_627_776 },
  { symbol: "TiB", label: "Tebibyte (TiB)", bits: 8_796_093_022_208 },
];

const formatNumber = new Intl.NumberFormat(undefined, {
  maximumSignificantDigits: 10,
});

const DataUnitConverter = () => {
  const [amount, setAmount] = useState("1");
  const [fromUnit, setFromUnit] = useState("Mb");
  const [toUnit, setToUnit] = useState("MB");

  const numericAmount = Number(amount);
  const from = DATA_UNITS.find((unit) => unit.symbol === fromUnit);
  const to = DATA_UNITS.find((unit) => unit.symbol === toUnit);
  const isValid = amount.trim() !== "" && Number.isFinite(numericAmount) && numericAmount >= 0;
  const converted = isValid ? (numericAmount * from.bits) / to.bits : null;

  const swapUnits = () => {
    setFromUnit(toUnit);
    setToUnit(fromUnit);
  };

  return (
    <section className="data-unit-converter" aria-labelledby="data-unit-title">
      <header className="data-unit-header">
        <span className="tools-label">NETWORK UTILITIES</span>
        <h2 className="tools-title" id="data-unit-title">Data Unit Converter</h2>
        <p className="tools-subtitle">
          Convert bits and bytes across decimal and binary units.
        </p>
      </header>

      <div className="data-unit-form">
        <label className="data-unit-field">
          <span>Amount</span>
          <input
            type="number"
            min="0"
            step="any"
            value={amount}
            onChange={(event) => setAmount(event.target.value)}
            aria-label="Amount to convert"
          />
        </label>

        <label className="data-unit-field">
          <span>From</span>
          <select
            value={fromUnit}
            onChange={(event) => setFromUnit(event.target.value)}
            aria-label="Convert from unit"
          >
            {DATA_UNITS.map((unit) => (
              <option key={unit.symbol} value={unit.symbol}>{unit.label}</option>
            ))}
          </select>
        </label>

        <button
          type="button"
          className="data-unit-swap"
          onClick={swapUnits}
          aria-label="Swap units"
          title="Swap units"
        >
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M7 7h13m0 0-3-3m3 3-3 3M17 17H4m0 0 3 3m-3-3 3-3" />
          </svg>
        </button>

        <label className="data-unit-field">
          <span>To</span>
          <select
            value={toUnit}
            onChange={(event) => setToUnit(event.target.value)}
            aria-label="Convert to unit"
          >
            {DATA_UNITS.map((unit) => (
              <option key={unit.symbol} value={unit.symbol}>{unit.label}</option>
            ))}
          </select>
        </label>
      </div>

      <div className="data-unit-result">
        <span>Result</span>
        <output aria-live="polite">
          {isValid
            ? `${formatNumber.format(converted)} ${to.symbol}`
            : "Enter a valid amount (0 or more)."}
        </output>
      </div>

      <p className="data-unit-note">
        Case matters: <strong>b</strong> is a bit and <strong>B</strong> is a byte.
        <strong> Mb</strong> means megabit; <strong>mb</strong> means millibit.
        Decimal prefixes use 1,000; binary prefixes (KiB, MiB, and so on) use 1,024.
      </p>
    </section>
  );
};

export default DataUnitConverter;
