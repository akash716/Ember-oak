import React, { useState } from 'react';
import { ReservationData } from '../types/restaurant';
import { Calendar, Clock, Users, Flame, CheckCircle, AlertCircle, Phone, Sparkles, MapPin } from 'lucide-react';

interface ReservationSectionProps {
  initialPartySize?: number;
}

export const ReservationSection: React.FC<ReservationSectionProps> = ({ initialPartySize = 2 }) => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    guests: initialPartySize,
    date: new Date().toISOString().split('T')[0],
    time: '18:30',
    seatingZone: 'Hearthside Table',
    specialRequests: '',
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [confirmedReservation, setConfirmedReservation] = useState<ReservationData | null>(null);

  const seatingZones = [
    { id: 'hearth', name: 'Hearthside Table', desc: 'Direct glow from the wood-fire ovens' },
    { id: 'main', name: 'Main Dining Room', desc: 'Intimate ambiance and candlelit timber' },
    { id: 'booth', name: 'Oak Booth', desc: 'High-backed banquette for lingering suppers' },
    { id: 'counter', name: "Chef's Counter", desc: 'Front-row view of the fire & plating' },
  ];

  const timeSlots = [
    '16:00', '16:30', '17:00', '17:30', '18:00', '18:30',
    '19:00', '19:30', '20:00', '20:30', '21:00'
  ];

  const formatDisplayTime = (time: string) => {
    const [h, m] = time.split(':').map(Number);
    const period = h >= 12 ? 'pm' : 'am';
    const displayH = h % 12 || 12;
    return `${displayH}:${m === 0 ? '00' : m} ${period}`;
  };

  const validate = () => {
    const newErrors: Record<string, string> = {};
    if (!formData.name.trim()) newErrors.name = 'Please provide your full name.';
    if (!formData.phone.trim()) {
      newErrors.phone = 'Phone number is required for SMS confirmation.';
    } else if (formData.phone.trim().length < 7) {
      newErrors.phone = 'Please provide a valid phone number.';
    }
    if (formData.guests < 1 || formData.guests > 8) {
      newErrors.guests = 'Online bookings accommodate 1–8 guests. For 9+, call our host.';
    }
    if (!formData.date) newErrors.date = 'Please select a reservation date.';
    if (!formData.time) newErrors.time = 'Please select an evening seating time.';

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);
    // Simulate prompt/demo submission
    setTimeout(() => {
      const code = `EO-${Math.floor(1000 + Math.random() * 9000)}`;
      setConfirmedReservation({
        ...formData,
        confirmationCode: code,
        createdAt: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      });
      setIsSubmitting(false);
    }, 650);
  };

  const handleReset = () => {
    setConfirmedReservation(null);
    setFormData({
      name: '',
      phone: '',
      email: '',
      guests: 2,
      date: new Date().toISOString().split('T')[0],
      time: '18:30',
      seatingZone: 'Hearthside Table',
      specialRequests: '',
    });
    setErrors({});
  };

  return (
    <section id="reservations" className="py-24 md:py-32 px-6 md:px-12 bg-[#171614] relative border-b border-[#45403a]/30">
      <div className="max-w-4xl mx-auto">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 mb-3">
            <span className="w-1.5 h-1.5 rounded-full bg-[#f28c5c]" />
            <span className="text-xs uppercase font-sans tracking-[0.2em] text-[#f28c5c] font-medium">
              Save Your Seat
            </span>
          </div>

          <h2 className="text-4xl sm:text-5xl md:text-6xl font-editorial font-normal text-[#f2ece2] tracking-tight mb-4">
            There&apos;s a place for you.
          </h2>

          <p className="text-sm sm:text-base text-[#b9b0a5] font-light leading-relaxed">
            Choose a day and time, and we&apos;ll be ready to welcome you. For parties of seven or more, give us a call.
          </p>
        </div>

        {/* Demo Notification Banner (Mandatory requirement from prompt) */}
        <div className="mb-10 p-4 rounded-xl bg-[#201e1b] border border-[#45403a]/60 flex items-start gap-3 text-xs text-[#b9b0a5]">
          <AlertCircle className="w-4 h-4 text-[#f28c5c] shrink-0 mt-0.5" />
          <div>
            <span className="font-semibold text-[#f2ece2] block sm:inline mr-2">Reservation demo</span>
            This sample form shows live input validation and immediate confirmation pass feedback. It does not submit to a live restaurant host system.
          </div>
        </div>

        {/* Form or Confirmed Pass */}
        {confirmedReservation ? (
          /* Confirmed Reservation Pass State */
          <div className="bg-[#201e1b] rounded-2xl border border-[#f28c5c]/40 p-8 sm:p-12 shadow-2xl relative overflow-hidden animate-in fade-in zoom-in-95 duration-300">
            {/* Background glowing hearth ember accent */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-radial from-[#f28c5c]/10 to-transparent pointer-events-none" />

            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 pb-8 border-b border-[#45403a]/40 mb-8">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-[#8bd3a0]/15 border border-[#8bd3a0]/40 flex items-center justify-center text-[#8bd3a0]">
                  <CheckCircle className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-2xl font-editorial text-[#f2ece2] font-medium">
                    Table Reserved for {confirmedReservation.name}
                  </h3>
                  <p className="text-xs text-[#b9b0a5] mt-1">
                    Confirmation #{confirmedReservation.confirmationCode} · Demo requested at {confirmedReservation.createdAt}
                  </p>
                </div>
              </div>

              <div className="px-4 py-2 rounded-lg bg-[#292622] border border-[#45403a] text-xs font-mono text-[#f28c5c] self-start sm:self-auto">
                CONFIRMED PASS
              </div>
            </div>

            {/* Reservation Pass Details Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 mb-8 text-xs">
              <div>
                <span className="text-[#b9b0a5] block uppercase tracking-wider text-[10px] mb-1">Date</span>
                <span className="font-editorial text-base text-[#f2ece2] font-medium">
                  {new Date(confirmedReservation.date + 'T12:00:00').toLocaleDateString('en-US', {
                    weekday: 'short',
                    month: 'short',
                    day: 'numeric',
                  })}
                </span>
              </div>

              <div>
                <span className="text-[#b9b0a5] block uppercase tracking-wider text-[10px] mb-1">Seating Time</span>
                <span className="font-editorial text-base text-[#f28c5c] font-medium">
                  {formatDisplayTime(confirmedReservation.time)}
                </span>
              </div>

              <div>
                <span className="text-[#b9b0a5] block uppercase tracking-wider text-[10px] mb-1">Guests</span>
                <span className="font-editorial text-base text-[#f2ece2] font-medium">
                  {confirmedReservation.guests} {confirmedReservation.guests === 1 ? 'Guest' : 'Guests'}
                </span>
              </div>

              <div>
                <span className="text-[#b9b0a5] block uppercase tracking-wider text-[10px] mb-1">Zone</span>
                <span className="font-editorial text-base text-[#f2ece2] font-medium">
                  {confirmedReservation.seatingZone}
                </span>
              </div>
            </div>

            {/* Helpful Guest Note */}
            <div className="p-4 rounded-xl bg-[#171614] border border-[#45403a]/40 text-xs text-[#b9b0a5] leading-relaxed mb-8">
              <p>
                We hold reservations for 15 minutes past the seating time. Need to adjust or arriving early for a hearth aperitivo?
                Call our dining room directly at <span className="text-[#f2ece2] font-medium">(555) 014-0286</span>.
              </p>
            </div>

            {/* Actions */}
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
              <button
                onClick={() => window.print()}
                className="w-full sm:w-auto px-6 py-3 text-xs font-semibold uppercase tracking-wider text-[#f2ece2] bg-[#292622] hover:bg-[#322e29] border border-[#45403a] rounded-md transition-colors cursor-pointer"
              >
                Print Confirmation Pass
              </button>

              <button
                onClick={handleReset}
                className="w-full sm:w-auto px-6 py-3 text-xs font-semibold uppercase tracking-wider text-[#21140e] bg-[#f28c5c] hover:bg-[#ffad82] rounded-md transition-colors cursor-pointer"
              >
                Book Another Table
              </button>
            </div>
          </div>
        ) : (
          /* Active Form */
          <form
            onSubmit={handleSubmit}
            className="bg-[#201e1b] rounded-2xl border border-[#45403a]/50 p-8 sm:p-12 shadow-2xl space-y-8"
          >
            {/* Seating Area Preference */}
            <div>
              <label className="block text-xs font-sans uppercase tracking-wider text-[#f2ece2] mb-3">
                Select Seating Area
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {seatingZones.map((zone) => {
                  const isSelected = formData.seatingZone === zone.name;
                  return (
                    <button
                      type="button"
                      key={zone.id}
                      onClick={() => setFormData({ ...formData, seatingZone: zone.name })}
                      className={`p-3.5 rounded-xl border text-left transition-all cursor-pointer ${
                        isSelected
                          ? 'bg-[#292622] border-[#f28c5c] text-[#f2ece2] ring-1 ring-[#f28c5c]'
                          : 'bg-[#171614] border-[#45403a]/40 text-[#b9b0a5] hover:border-[#45403a]'
                      }`}
                    >
                      <div className="text-sm font-editorial font-medium text-[#f2ece2] flex items-center justify-between">
                        <span>{zone.name}</span>
                        {isSelected && <span className="w-2 h-2 rounded-full bg-[#f28c5c]" />}
                      </div>
                      <p className="text-[11px] text-[#b9b0a5] mt-1">{zone.desc}</p>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Row 1: Name & Phone */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <label htmlFor="res-name" className="block text-xs font-sans uppercase tracking-wider text-[#b9b0a5] mb-2">
                  Your Name *
                </label>
                <input
                  id="res-name"
                  type="text"
                  required
                  placeholder="e.g., Katherine Miller"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className={`w-full px-4 py-3 rounded-lg bg-[#171614] border text-sm text-[#f2ece2] placeholder-[#b9b0a5]/40 focus:outline-none focus:ring-2 focus:ring-[#f28c5c] transition-all ${
                    errors.name ? 'border-[#ff9b8c]' : 'border-[#45403a]'
                  }`}
                />
                {errors.name && <p className="text-xs text-[#ff9b8c] mt-1.5">{errors.name}</p>}
              </div>

              <div>
                <label htmlFor="res-phone" className="block text-xs font-sans uppercase tracking-wider text-[#b9b0a5] mb-2">
                  Phone Number *
                </label>
                <input
                  id="res-phone"
                  type="tel"
                  required
                  placeholder="(555) 000-0000"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  className={`w-full px-4 py-3 rounded-lg bg-[#171614] border text-sm text-[#f2ece2] placeholder-[#b9b0a5]/40 focus:outline-none focus:ring-2 focus:ring-[#f28c5c] transition-all ${
                    errors.phone ? 'border-[#ff9b8c]' : 'border-[#45403a]'
                  }`}
                />
                {errors.phone && <p className="text-xs text-[#ff9b8c] mt-1.5">{errors.phone}</p>}
              </div>
            </div>

            {/* Row 2: Guests, Date, and Time */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              {/* Guests */}
              <div>
                <label htmlFor="res-guests" className="block text-xs font-sans uppercase tracking-wider text-[#b9b0a5] mb-2">
                  Guests
                </label>
                <select
                  id="res-guests"
                  value={formData.guests}
                  onChange={(e) => setFormData({ ...formData, guests: Number(e.target.value) })}
                  className="w-full px-4 py-3 rounded-lg bg-[#171614] border border-[#45403a] text-sm text-[#f2ece2] focus:outline-none focus:ring-2 focus:ring-[#f28c5c] transition-all cursor-pointer"
                >
                  {[1, 2, 3, 4, 5, 6, 7, 8].map((n) => (
                    <option key={n} value={n} className="bg-[#171614] text-[#f2ece2]">
                      {n} {n === 1 ? 'Guest' : 'Guests'}
                    </option>
                  ))}
                </select>
                <span className="text-[11px] text-[#b9b0a5]/60 mt-1 block">1–8 guests</span>
              </div>

              {/* Date */}
              <div>
                <label htmlFor="res-date" className="block text-xs font-sans uppercase tracking-wider text-[#b9b0a5] mb-2">
                  Date *
                </label>
                <input
                  id="res-date"
                  type="date"
                  required
                  value={formData.date}
                  onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                  className="w-full px-4 py-3 rounded-lg bg-[#171614] border border-[#45403a] text-sm text-[#f2ece2] focus:outline-none focus:ring-2 focus:ring-[#f28c5c] transition-all cursor-pointer"
                />
              </div>

              {/* Time */}
              <div>
                <label htmlFor="res-time" className="block text-xs font-sans uppercase tracking-wider text-[#b9b0a5] mb-2">
                  Time *
                </label>
                <select
                  id="res-time"
                  value={formData.time}
                  onChange={(e) => setFormData({ ...formData, time: e.target.value })}
                  className="w-full px-4 py-3 rounded-lg bg-[#171614] border border-[#45403a] text-sm text-[#f2ece2] focus:outline-none focus:ring-2 focus:ring-[#f28c5c] transition-all cursor-pointer"
                >
                  {timeSlots.map((slot) => (
                    <option key={slot} value={slot} className="bg-[#171614] text-[#f2ece2]">
                      {formatDisplayTime(slot)}
                    </option>
                  ))}
                </select>
                <span className="text-[11px] text-[#b9b0a5]/60 mt-1 block">Every 30 min</span>
              </div>
            </div>

            {/* Row 3: Special Requests / Dietary */}
            <div>
              <label htmlFor="res-notes" className="block text-xs font-sans uppercase tracking-wider text-[#b9b0a5] mb-2">
                Dietary Preferences or Special Requests
              </label>
              <input
                id="res-notes"
                type="text"
                placeholder="e.g., Anniversary dinner, shellfish allergy, high-chair needed"
                value={formData.specialRequests}
                onChange={(e) => setFormData({ ...formData, specialRequests: e.target.value })}
                className="w-full px-4 py-3 rounded-lg bg-[#171614] border border-[#45403a] text-sm text-[#f2ece2] placeholder-[#b9b0a5]/40 focus:outline-none focus:ring-2 focus:ring-[#f28c5c] transition-all"
              />
            </div>

            {/* Submit Button */}
            <div className="pt-4 flex flex-col sm:flex-row items-center justify-between gap-4">
              <span className="text-xs text-[#b9b0a5]">
                Immediate confirmation pass preview upon submission
              </span>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full sm:w-auto px-10 py-4 text-xs font-semibold uppercase tracking-widest text-[#21140e] bg-[#f28c5c] hover:bg-[#ffad82] rounded-md transition-all shadow-xl shadow-[#f28c5c]/20 hover:-translate-y-0.5 active:translate-y-0 cursor-pointer disabled:opacity-50"
              >
                {isSubmitting ? 'Reserving Your Table...' : 'Request a Table ↗'}
              </button>
            </div>
          </form>
        )}
      </div>
    </section>
  );
};
