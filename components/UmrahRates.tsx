"use client";

import { useState } from "react";
import { FaWhatsapp } from "react-icons/fa";
import { CalendarDays, Check, Info } from "lucide-react";
import {
  ROOM_LABELS,
  formatDate,
  umrahOptionWhatsAppText,
  type RoomType,
  type TravelPackage,
  type UmrahDeparture,
  type UmrahHotel,
  type UmrahHotelOption,
} from "@/data/packages";
import { UMRAH_PACKAGE_DISCLAIMER, formatPKR, whatsappLink } from "@/lib/site";

const ROOMS = Object.keys(ROOM_LABELS) as RoomType[];

// Departures and the hotel-option rate table for an Umrah package.
// Pick a departure (optional), then tap a price: WhatsApp opens with the
// package, hotels, room type, price and date already filled in.
export default function UmrahRates({ pkg, departures }: { pkg: TravelPackage; departures: UmrahDeparture[] }) {
  const umrah = pkg.umrah!;
  const [picked, setPicked] = useState<number | null>(departures.length === 1 ? 0 : null);
  const departure = picked === null ? undefined : departures[picked];
  const href = (option: UmrahHotelOption, room: RoomType) =>
    whatsappLink(umrahOptionWhatsAppText(pkg, option, room, departure));

  return (
    <section id="rates" className="py-16 lg:py-20 bg-[#faf7f0] scroll-mt-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Departures */}
        <div className="flex flex-wrap items-end justify-between gap-3 mb-5">
          <div>
            <p className="text-[#6b9e2b] font-[family-name:var(--font-body)] font-bold uppercase tracking-widest text-xs mb-2">
              Step 1 · Pick a date
            </p>
            <h2 className="font-[family-name:var(--font-heading)] text-3xl sm:text-4xl font-bold text-[#1a1a2e]">
              Departures <span className="text-[#c9a227]">from {umrah.departureCity} only</span>
            </h2>
          </div>
          <span className="bg-[#c9a227] text-[#1a1a2e] font-[family-name:var(--font-body)] font-bold text-xs uppercase tracking-widest px-4 py-2 rounded-full">
            Limited seats
          </span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 mb-14" role="radiogroup" aria-label="Departure date">
          {departures.map((d, i) => {
            const active = picked === i;
            return (
              <button
                key={d.depart}
                type="button"
                role="radio"
                aria-checked={active}
                onClick={() => setPicked(active ? null : i)}
                className={`relative text-left rounded-2xl border px-4 py-3.5 transition-colors font-[family-name:var(--font-body)] ${
                  active ? "bg-[#1a1a2e] border-[#1a1a2e] text-white" : "bg-white border-[#e8e0d0] hover:border-[#c9a227] text-[#1a1a2e]"
                }`}
              >
                {active && (
                  <span className="absolute top-3 right-3 w-5 h-5 rounded-full bg-[#c9a227] flex items-center justify-center">
                    <Check size={12} className="text-[#1a1a2e]" strokeWidth={3} />
                  </span>
                )}
                {d.label && (
                  <span className={`block text-[11px] font-bold uppercase tracking-widest mb-0.5 ${active ? "text-[#e8c84a]" : "text-[#c9a227]"}`}>
                    {d.label}
                  </span>
                )}
                <span className="block font-[family-name:var(--font-heading)] text-lg font-bold leading-tight">
                  {formatDate(d.depart, { weekday: "short", day: "numeric", month: "short" })}
                </span>
                <span className={`block text-xs mt-0.5 ${active ? "text-white/70" : "text-[#7a7a7a]"}`}>
                  Return {formatDate(d.return, { day: "numeric", month: "short", year: "numeric" })}
                </span>
              </button>
            );
          })}
        </div>

        {/* Rates */}
        <div className="flex flex-wrap items-end justify-between gap-3 mb-5">
          <div>
            <p className="text-[#6b9e2b] font-[family-name:var(--font-body)] font-bold uppercase tracking-widest text-xs mb-2">
              Step 2 · Pick hotels and room
            </p>
            <h2 className="font-[family-name:var(--font-heading)] text-3xl sm:text-4xl font-bold text-[#1a1a2e]">Package Rates</h2>
          </div>
          <p className="font-[family-name:var(--font-body)] text-[#7a7a7a] text-sm">Per person, PKR · tap a price to book</p>
        </div>

        {departure && (
          <p className="mb-4 inline-flex items-center gap-2 bg-white border border-[#e8e0d0] rounded-full px-4 py-2 font-[family-name:var(--font-body)] text-sm text-[#1a1a2e]">
            <CalendarDays size={15} className="text-[#c9a227]" />
            Booking for <strong>{formatDate(departure.depart, { weekday: "short", day: "numeric", month: "short" })}</strong>
          </p>
        )}

        {/* Desktop and tablet: the table from the creative */}
        <div className="hidden md:block overflow-hidden rounded-3xl border border-[#e8e0d0] bg-white">
          <table className="w-full font-[family-name:var(--font-body)]">
            <thead>
              <tr className="bg-[#1a1a2e] text-white text-sm">
                <th className="w-10" />
                <th className="text-left font-bold py-4 px-3">
                  Makkah hotel<span className="block text-[11px] font-normal text-white/60">Distance to Haram</span>
                </th>
                <th className="text-left font-bold py-4 px-3">
                  Madinah hotel<span className="block text-[11px] font-normal text-white/60">Distance to Haram</span>
                </th>
                {ROOMS.map((r) => (
                  <th key={r} className={`font-bold py-4 px-2 w-[13%] ${r === "sharing" ? "bg-[#c9a227] text-[#1a1a2e]" : ""}`}>
                    {ROOM_LABELS[r]}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {umrah.options.map((o, i) => (
                <tr key={i} className="border-t border-[#f0e9dc]">
                  <td className="text-center text-[#9a9a9a] text-sm">{i + 1}</td>
                  <td className="py-4 px-3"><HotelCell hotel={o.makkah} /></td>
                  <td className="py-4 px-3"><HotelCell hotel={o.madinah} /></td>
                  {ROOMS.map((r) => (
                    <td key={r} className={`p-1.5 text-center ${r === "sharing" ? "bg-[#c9a227]/10" : ""}`}>
                      <PriceLink price={o.prices[r]} href={href(o, r)} room={r} emphasis={r === "sharing"} />
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Phones: one card per hotel option */}
        <ol className="md:hidden space-y-4">
          {umrah.options.map((o, i) => (
            <li key={i} className="bg-white rounded-3xl border border-[#e8e0d0] p-5">
              <p className="font-[family-name:var(--font-body)] text-[11px] font-bold uppercase tracking-widest text-[#c9a227] mb-3">
                Option {i + 1}
              </p>
              <div className="grid grid-cols-2 gap-4 mb-4">
                <div>
                  <p className="font-[family-name:var(--font-body)] text-[11px] uppercase tracking-widest text-[#9a9a9a] mb-1">Makkah</p>
                  <HotelCell hotel={o.makkah} />
                </div>
                <div>
                  <p className="font-[family-name:var(--font-body)] text-[11px] uppercase tracking-widest text-[#9a9a9a] mb-1">Madinah</p>
                  <HotelCell hotel={o.madinah} />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-2">
                {ROOMS.map((r) => (
                  <PriceLink key={r} price={o.prices[r]} href={href(o, r)} room={r} emphasis={r === "sharing"} showRoom />
                ))}
              </div>
            </li>
          ))}
        </ol>

        <div className="mt-6 space-y-2 font-[family-name:var(--font-body)] text-[#7a7a7a] text-xs">
          {umrah.notes?.map((n) => <p key={n}>{n}.</p>)}
          <p className="flex items-start gap-2">
            <Info size={13} className="shrink-0 mt-0.5" />
            {UMRAH_PACKAGE_DISCLAIMER}
          </p>
        </div>
      </div>
    </section>
  );
}

function HotelCell({ hotel }: { hotel: UmrahHotel }) {
  return (
    <div className="font-[family-name:var(--font-body)]">
      <p className="font-[family-name:var(--font-heading)] font-bold text-[#1a1a2e] text-[15px] leading-snug">{hotel.name}</p>
      {hotel.distance && <p className="text-[#1a1a2e] text-sm font-bold">{hotel.distance}</p>}
      {hotel.note && <p className="text-[#7a7a7a] text-xs">{hotel.note}</p>}
    </div>
  );
}

function PriceLink({
  price,
  href,
  room,
  emphasis,
  showRoom = false,
}: {
  price: number | null;
  href: string;
  room: RoomType;
  emphasis: boolean;
  showRoom?: boolean;
}) {
  const roomLabel = showRoom && (
    <span className="block text-[10px] font-bold uppercase tracking-widest text-[#9a9a9a] mb-0.5">{ROOM_LABELS[room]}</span>
  );
  if (price === null) {
    return (
      <div className={`rounded-xl px-3 py-2.5 font-[family-name:var(--font-body)] ${showRoom ? "bg-[#f7f5f0]" : ""}`}>
        {roomLabel}
        <span className="text-[#9a9a9a] font-bold">N/A</span>
      </div>
    );
  }
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      data-track="umrah_rate"
      aria-label={`Book ${ROOM_LABELS[room]} room at ${formatPKR(price)} per person on WhatsApp`}
      className={`group block rounded-xl px-3 py-2.5 font-[family-name:var(--font-body)] transition-colors hover:bg-[#25D366] hover:text-white ${
        showRoom ? (emphasis ? "bg-[#c9a227]/15" : "bg-[#f7f5f0]") : ""
      } text-[#1a1a2e]`}
    >
      {roomLabel}
      <span className={`block font-bold tabular-nums ${emphasis ? "text-lg" : "text-base"}`}>{price.toLocaleString("en-PK")}</span>
      <span className="flex items-center justify-center gap-1 text-[10px] font-bold uppercase tracking-wide text-[#25D366] group-hover:text-white md:opacity-0 md:group-hover:opacity-100 md:group-focus-visible:opacity-100 transition-opacity max-md:justify-start">
        <FaWhatsapp size={11} /> Book
      </span>
    </a>
  );
}
