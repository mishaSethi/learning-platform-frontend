import { useState } from "react";
import { FiX } from "react-icons/fi";
import { createBooking } from "../api";
import { POPULAR_TREKS } from "../data/mountains";

// Tomorrow as YYYY-MM-DD, the format a date input needs
function tomorrow() {
  const date = new Date();
  date.setDate(date.getDate() + 1);
  return date.toLocaleDateString("en-CA");
}

// Counts both the first and the last day; 0 until both dates are valid
function countDays(start, end) {
  if (!start || !end || end < start) return 0;
  return Math.round((new Date(end) - new Date(start)) / 86400000) + 1;
}

export default function BookingForm({ trek, onClose }) {
  const [minDate] = useState(tomorrow);
  const [form, setForm] = useState({
    trekName: trek ?? "",
    startDate: "",
    endDate: "",
    groupSize: 1,
    experienceLevel: "Beginner",
    emergencyContactName: "",
    emergencyContactPhone: "",
  });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [done, setDone] = useState(false);

  const days = countDays(form.startDate, form.endDate);
  const selectedTrek = POPULAR_TREKS.find((t) => t.name === form.trekName);

  // One handler for every field: "name" says which one changed
  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    if (days > 30) {
      setError("A trek can be at most 30 days.");
      return;
    }
    setLoading(true);
    try {
      await createBooking({ ...form, groupSize: Number(form.groupSize) });
      setDone(true);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="modal-backdrop">
      <div
        className="modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="booking-title"
      >
        <button
          type="button"
          className="modal-close"
          aria-label="Close"
          onClick={onClose}
        >
          <FiX />
        </button>

        {done ? (
          <>
            <h2 id="booking-title">Request sent!</h2>
            <p>Your {form.trekName} booking is pending approval.</p>
            <button type="button" onClick={onClose}>
              Done
            </button>
          </>
        ) : (
          <>
            <h2 id="booking-title">Book your trek</h2>
            <form className="booking-form" onSubmit={handleSubmit}>
              <label>
                Trek
                <select
                  name="trekName"
                  value={form.trekName}
                  onChange={handleChange}
                  required
                >
                  <option value="">Choose a trek</option>
                  {POPULAR_TREKS.map((t) => (
                    <option key={t.name}>{t.name}</option>
                  ))}
                </select>
              </label>
              <label>
                Start date
                <input
                  type="date"
                  name="startDate"
                  min={minDate}
                  value={form.startDate}
                  onChange={handleChange}
                  required
                />
              </label>
              <label>
                End date
                <input
                  type="date"
                  name="endDate"
                  min={form.startDate || minDate}
                  value={form.endDate}
                  onChange={handleChange}
                  required
                />
              </label>
              <p className="booking-days">
                {days > 0 && (
                  <strong>
                    Total: {days} {days === 1 ? "day" : "days"}.{" "}
                  </strong>
                )}
                {selectedTrek && <>Usually takes {selectedTrek.duration}.</>}
              </p>
              <label>
                Group size (1–12)
                <input
                  type="number"
                  name="groupSize"
                  min="1"
                  max="12"
                  value={form.groupSize}
                  onChange={handleChange}
                  required
                />
              </label>
              <label>
                Experience
                <select
                  name="experienceLevel"
                  value={form.experienceLevel}
                  onChange={handleChange}
                >
                  <option>Beginner</option>
                  <option>Intermediate</option>
                  <option>Expert</option>
                </select>
              </label>
              <label>
                Emergency contact name
                <input
                  name="emergencyContactName"
                  maxLength="60"
                  value={form.emergencyContactName}
                  onChange={handleChange}
                  required
                />
              </label>
              <label>
                Emergency contact phone
                <input
                  type="tel"
                  name="emergencyContactPhone"
                  pattern="\+?[0-9]{7,15}"
                  title="7 to 15 digits, no spaces"
                  value={form.emergencyContactPhone}
                  onChange={handleChange}
                  required
                />
              </label>
              {error && <p className="error">{error}</p>}
              <button type="submit" disabled={loading}>
                {loading ? "Sending…" : "Request booking"}
              </button>
            </form>
          </>
        )}
      </div>
    </div>
  );
}
