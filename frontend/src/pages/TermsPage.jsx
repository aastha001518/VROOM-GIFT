import LegalDocumentLayout from "../components/LegalDocumentLayout.jsx";

const TERMS_SECTIONS = [
  {
    id: "acceptance",
    heading: "Acceptance of Terms",
    paragraphs: [
      "By creating an account, booking a race-watching event, purchasing merchandise, or sending a digital gift on Vroom & Gift, you agree to these Terms of Service.",
      "You must be at least 18 years old—or have verified guardian permission—to maintain a Paddock Pass account and complete bookings.",
    ],
  },
  {
    id: "accounts",
    heading: "Paddock Pass Accounts",
    paragraphs: [
      "You are responsible for maintaining the confidentiality of your login credentials and for all bookings, gift transfers, and membership changes made under your account.",
      "Account details must remain accurate and truthful. We reserve the right to suspend accounts involved in unauthorized access, automated scraping, or fraudulent redemptions.",
    ],
  },
  {
    id: "bookings",
    heading: "Race Watch-Party Bookings & Seating",
    paragraphs: [
      "Event bookings grant entry to the designated watch-party venue and selected seating tier (Grandstand Standard, Apex Lounge, or Paddock VIP) for the scheduled date and time.",
      "Cancellations made through your account prior to event check-in are subject to venue capacity policies. Food, drink, and merchandise add-ons are fulfilled on-site during the event.",
    ],
  },
  {
    id: "gifts",
    heading: "Digital Gifts & Redemption Codes",
    paragraphs: [
      "Each digital gift generates a unique single-use redemption code (formatted VROOM-XXXX-XXXX) delivered to the recipient email specified at checkout.",
      "Once redeemed by a member account, digital gift balances and event passes are non-transferable and cannot be exchanged for cash unless required by applicable law.",
    ],
  },
  {
    id: "memberships",
    heading: "Memberships & Merchandising",
    paragraphs: [
      "Monthly membership tiers (Grid Pass, Paddock Club, and VIP Apex) unlock recurring perks and event discounts while your subscription remains active.",
      "Official Vroom & Gift merchandise availability is subject to stock levels. Damaged or defective items may be exchanged within 14 days of delivery or event pickup.",
    ],
  },
  {
    id: "liability",
    heading: "Changes & Contact",
    paragraphs: [
      "Race broadcast schedules and venue timings follow official motorsport calendars and may adjust due to weather or circuit conditions.",
      "If you have questions regarding these Terms, contact the Vroom & Gift Paddock Support desk via the Help Center.",
    ],
  },
];

export default function TermsPage() {
  return (
    <LegalDocumentLayout
      eyebrow="LEGAL & GOVERNANCE"
      passCode="03 / TERMS OF SERVICE"
      title="Terms of Service"
      subtitle="Clear rules governing race-watching event bookings, Paddock Pass memberships, merchandise orders, and digital gifting."
      lastUpdated="December 9, 2026"
      activeTab="terms"
      sections={TERMS_SECTIONS}
    />
  );
}
