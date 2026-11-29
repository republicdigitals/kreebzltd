import { notFound } from "next/navigation";
import Image from "next/image";
import { getPublishedPropertyBySlug, getPublishedPropertyById } from "@/data/properties";
import { formatConvertedPrice, cleanPriceString } from "@/lib/currency";
import { amenityDef, completionLabel } from "@/lib/amenities";
import PackPrintButton from "@/components/PackPrintButton";

export const dynamic = "force-dynamic";

function formatSqm(v: number) {
  return `${v.toLocaleString()} m²`;
}

export default async function InvestorPackPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const decoded = decodeURIComponent(slug);
  let property = await getPublishedPropertyBySlug(decoded);
  if (!property) property = await getPublishedPropertyById(decoded);
  if (!property) notFound();

  const addressPrivate = property.addressPublic === false;
  const displayAddress = addressPrivate
    ? `${property.neighbourhood}, ${property.city}`
    : `${property.address}, ${property.neighbourhood}`;

  const priceDisplay = property.priceOnRequest
    ? "Price on request"
    : property.priceValue
      ? formatConvertedPrice(property.priceValue, "USD", property.priceCurrency)
      : cleanPriceString(property.price);

  const isLease = property.status === "For Lease";
  const leaseRows = [
    property.leaseAnnualRent && { label: "Annual rent", value: property.leaseAnnualRent },
    property.leaseYearsUpfront && { label: "Years payable upfront", value: `${property.leaseYearsUpfront}` },
    property.leaseDeposit && { label: "Deposit", value: property.leaseDeposit },
    property.leaseAgencyFeePct && { label: "Agency fee", value: `${property.leaseAgencyFeePct}%` },
    property.leaseLegalFeePct && { label: "Legal fee", value: `${property.leaseLegalFeePct}%` },
    property.leaseRenewalTerms && { label: "Renewal terms", value: property.leaseRenewalTerms },
  ].filter(Boolean) as { label: string; value: string }[];

  const specs = [
    { label: "Status", value: property.status },
    { label: "Type", value: property.type },
    property.beds > 0 && { label: "Bedrooms", value: `${property.beds}` },
    property.baths > 0 && { label: "Bathrooms", value: `${property.baths}` },
    property.internalSqm && { label: "Internal size", value: formatSqm(property.internalSqm) },
    property.landSqm && { label: "Land size", value: formatSqm(property.landSqm) },
    ((property.staffBeds ?? 0) > 0 || (property.staffBaths ?? 0) > 0) && {
      label: "Staff quarters",
      value: [
        (property.staffBeds ?? 0) > 0 ? `${property.staffBeds} bed` : "",
        (property.staffBaths ?? 0) > 0 ? `${property.staffBaths} bath` : "",
      ].filter(Boolean).join(" / "),
    },
    (((property.parkingCount ?? 0) > 0) || property.parkingType) && {
      label: "Parking",
      value: [(property.parkingCount ?? 0) > 0 ? `${property.parkingCount}` : "", property.parkingType || ""].filter(Boolean).join(" · "),
    },
    property.furnishing && { label: "Furnishing", value: property.furnishing },
    property.completionStatus && { label: "Completion", value: completionLabel(property.completionStatus) },
    property.handoverDate && { label: "Handover", value: property.handoverDate },
    property.titleStatus && { label: "Title", value: property.titleStatus },
    property.tenure && { label: "Tenure", value: property.tenure },
    property.powerDetails && { label: "Power", value: property.powerDetails },
    property.waterDetails && { label: "Water", value: property.waterDetails },
    property.internetDetails && { label: "Internet", value: property.internetDetails },
    property.securityDetails && { label: "Security", value: property.securityDetails },
    property.serviceCharge && { label: "Service charge", value: property.serviceCharge },
    { label: "Location", value: `${property.neighbourhood}, ${property.city}` },
  ].filter(Boolean) as { label: string; value: string }[];

  const photos = (property.gallery?.length ? property.gallery : property.image ? [property.image] : []).slice(0, 8);
  const hero = photos[0];
  const gridPhotos = photos.slice(1, 7);
  const floorPlans = property.floorPlans ?? [];
  const today = new Date().toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" });

  return (
    <div className="min-h-screen bg-white text-black print:bg-white">
      {/* Screen-only toolbar */}
      <div className="print:hidden sticky top-[var(--nav-height-mobile)] lg:top-[var(--nav-height-desktop)] z-10 bg-white border-b border-black/10 px-6 lg:px-12 py-4 flex items-center justify-between">
        <p className="text-xs text-black/60">Investor pack — {displayAddress}</p>
        <PackPrintButton />
      </div>

      <main className="max-w-[900px] mx-auto px-6 lg:px-10 py-10 print:px-0 print:py-0 print:max-w-none">
        {/* Cover header */}
        <div className="pb-8 border-b-2 border-black print:pt-8">
          <div className="flex items-start justify-between gap-6">
            <div>
              <p className="text-[10px] uppercase tracking-[0.25em] text-black/50 mb-3">Kreebz Ltd — Private Listing Pack</p>
              <h1 className="font-serif font-light text-4xl lg:text-5xl leading-[1.05] tracking-tight">{displayAddress}</h1>
              <p className="mt-3 text-sm text-black/60">{property.neighbourhood}, {property.city} · {property.type} · {property.status}</p>
            </div>
            <div className="text-right shrink-0">
              <p className="text-[10px] uppercase tracking-[0.2em] text-black/50 mb-1">{isLease ? "Lease" : "Price"}</p>
              <p className="font-serif font-light text-3xl">{priceDisplay}</p>
            </div>
          </div>
        </div>

        {/* Hero image */}
        {hero && (
          <section className="mt-8 break-inside-avoid">
            <div className="relative w-full aspect-[16/9] bg-black/5 overflow-hidden">
              <Image src={hero} alt={`${displayAddress} main photograph`} fill className="object-cover" sizes="900px" priority />
            </div>
          </section>
        )}

        {/* Key facts strip */}
        <section className="mt-8 grid grid-cols-3 sm:grid-cols-4 gap-px bg-black/10 border border-black/10 break-inside-avoid">
          {[
            property.beds > 0 && { k: "Bedrooms", v: `${property.beds}` },
            property.baths > 0 && { k: "Bathrooms", v: `${property.baths}` },
            property.internalSqm && { k: "Internal", v: formatSqm(property.internalSqm) },
            { k: "Status", v: property.status },
          ].filter(Boolean).map((f) => (
            <div key={(f as { k: string }).k} className="bg-white px-4 py-5 text-center">
              <p className="text-[9px] uppercase tracking-[0.2em] text-black/45">{(f as { k: string }).k}</p>
              <p className="mt-1 font-serif text-xl">{(f as { v: string }).v}</p>
            </div>
          ))}
        </section>

        {/* Overview */}
        <section className="mt-10 break-inside-avoid">
          <h2 className="text-[10px] uppercase tracking-[0.25em] text-black/50 pb-3 border-b border-black/10">Overview</h2>
          <p className="mt-4 text-[15px] leading-relaxed text-black/80 whitespace-pre-line">{property.description}</p>
        </section>

        {/* Specification */}
        <section className="mt-10 break-inside-avoid">
          <h2 className="text-[10px] uppercase tracking-[0.25em] text-black/50 pb-3 border-b border-black/10">Specification</h2>
          <dl className="mt-2">
            {specs.map((s) => (
              <div key={s.label} className="flex items-baseline justify-between gap-6 py-2.5 border-b border-black/5">
                <dt className="text-[10px] uppercase tracking-[0.15em] text-black/50 shrink-0">{s.label}</dt>
                <dd className="text-sm text-right">{s.value}</dd>
              </div>
            ))}
          </dl>
        </section>

        {/* Amenities / inclusions */}
        {(property.amenities?.length > 0 || property.inclusions?.length > 0) && (
          <section className="mt-10 grid sm:grid-cols-2 gap-8 break-inside-avoid">
            {property.amenities?.length > 0 && (
              <div>
                <h2 className="text-[10px] uppercase tracking-[0.25em] text-black/50 pb-3 border-b border-black/10">Amenities</h2>
                <ul className="mt-3 space-y-1.5">
                  {property.amenities.map((a) => <li key={a} className="text-sm text-black/80">{amenityDef(a)?.label ?? a}</li>)}
                </ul>
              </div>
            )}
            {property.inclusions?.length > 0 && (
              <div>
                <h2 className="text-[10px] uppercase tracking-[0.25em] text-black/50 pb-3 border-b border-black/10">Inclusions</h2>
                <ul className="mt-3 space-y-1.5">
                  {property.inclusions.map((a) => <li key={a} className="text-sm text-black/80">{a}</li>)}
                </ul>
              </div>
            )}
          </section>
        )}

        {/* Photo grid */}
        {gridPhotos.length > 0 && (
          <section className="mt-10">
            <h2 className="text-[10px] uppercase tracking-[0.25em] text-black/50 pb-3 border-b border-black/10">Photographs</h2>
            <div className="mt-4 grid grid-cols-2 gap-3">
              {gridPhotos.map((src, i) => (
                <div key={i} className="relative aspect-[4/3] bg-black/5 overflow-hidden break-inside-avoid">
                  <Image src={src} alt={`${displayAddress} photograph ${i + 2}`} fill className="object-cover" sizes="450px" />
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Interior details */}
        {property.rooms?.length > 0 && (
          <section className="mt-10 break-inside-avoid">
            <h2 className="text-[10px] uppercase tracking-[0.25em] text-black/50 pb-3 border-b border-black/10">Interior details</h2>
            <div className="mt-4 space-y-4">
              {property.rooms.map((room) => (
                <div key={room.heading}>
                  <h3 className="text-sm font-medium">{room.heading}</h3>
                  <p className="mt-1 text-sm text-black/70 leading-relaxed">{room.body}</p>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Floor plans */}
        {floorPlans.length > 0 && (
          <section className="mt-10">
            <h2 className="text-[10px] uppercase tracking-[0.25em] text-black/50 pb-3 border-b border-black/10">Floor plans</h2>
            <div className="mt-4 space-y-6">
              {floorPlans.map((plan) => (
                <figure key={plan.title} className="break-inside-avoid">
                  <div className="relative w-full aspect-[4/3] bg-black/[0.02] border border-black/10 overflow-hidden">
                    <Image src={plan.image} alt={`${plan.title} floor plan`} fill className="object-contain p-4" sizes="900px" />
                  </div>
                  <figcaption className="mt-2 text-xs text-black/60">{plan.title}</figcaption>
                </figure>
              ))}
            </div>
          </section>
        )}

        {/* Lease terms */}
        {isLease && leaseRows.length > 0 && (
          <section className="mt-10 break-inside-avoid">
            <h2 className="text-[10px] uppercase tracking-[0.25em] text-black/50 pb-3 border-b border-black/10">Lease terms</h2>
            <dl className="mt-2">
              {leaseRows.map((s) => (
                <div key={s.label} className="flex items-baseline justify-between gap-6 py-2.5 border-b border-black/5">
                  <dt className="text-[10px] uppercase tracking-[0.15em] text-black/50 shrink-0">{s.label}</dt>
                  <dd className="text-sm text-right">{s.value}</dd>
                </div>
              ))}
            </dl>
          </section>
        )}

        {/* Contact */}
        <section className="mt-12 mb-8 border-t-2 border-black pt-6 break-inside-avoid">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <p className="text-[10px] uppercase tracking-[0.25em] text-black/50">Arrange a private viewing</p>
              {property.principal?.name ? (
                <div className="mt-3">
                  <p className="font-serif text-xl">{property.principal.name}</p>
                  <p className="text-sm text-black/60">{property.principal.title || "Kreebz Principal"}</p>
                  {property.principal.phone && <p className="mt-1 text-sm">{property.principal.phone}</p>}
                </div>
              ) : (
                <p className="mt-3 font-serif text-xl">Kreebz Ltd</p>
              )}
              <p className="mt-3 text-xs text-black/50">kreebzltd.com/property/{property.slug || property.id}</p>
            </div>
            <p className="text-[10px] text-black/40">Prepared {today} · Details subject to verification · Kreebz Ltd, Lagos</p>
          </div>
        </section>
      </main>
    </div>
  );
}
