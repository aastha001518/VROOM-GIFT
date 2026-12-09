import LegalDocumentLayout from "../components/LegalDocumentLayout.jsx";

const PRIVACY_SECTIONS = [
  {
    id: "data-collected",
    heading: "Information We Collect",
    paragraphs: [
      "When you register for Vroom & Gift, we collect your full name, email address, and a securely hashed password (never stored in plain text).",
      "When you book events, subscribe to a membership tier, or send digital gifts, we store your booking preferences, seating selections, and recipient delivery details.",
    ],
  },
  {
    id: "how-we-use",
    heading: "How We Use Your Data",
    paragraphs: [
      "Your information is used strictly to authenticate your Paddock Pass session, confirm event seats, deliver digital gift codes to intended recipients, and manage membership benefits.",
      "We do not sell your personal email address, booking history, or gift recipient records to third-party advertisers.",
    ],
  },
  {
    id: "cookies-security",
    heading: "Cookies & Session Security",
    paragraphs: [
      "Vroom & Gift uses an HTTP-only authentication cookie (JWT) to keep you signed in securely across page reloads without exposing your session token to client-side scripts.",
      "Choosing 'Remember me' during login extends your authenticated session cookie up to 7 days; logging out clears the session immediately.",
    ],
  },
  {
    id: "gift-recipients",
    heading: "Recipient Information for Digital Gifts",
    paragraphs: [
      "When you send a digital gift, we process the recipient's name, email address, and personalized note solely to deliver and validate the VROOM-XXXX-XXXX gift code.",
    ],
  },
  {
    id: "your-rights",
    heading: "Your Privacy Choices",
    paragraphs: [
      "You can review your active account profile, bookings, and gift records anytime when logged in, and you may request account updates or deletion through Paddock Support.",
    ],
  },
  {
    id: "updates",
    heading: "Policy Updates",
    paragraphs: [
      "We may update this Privacy Policy as new Vroom & Gift features launch. Any updates will display a revised effective date at the top of this page.",
    ],
  },
];

export default function PrivacyPolicyPage() {
  return (
    <LegalDocumentLayout
      eyebrow="DATA & PRIVACY"
      passCode="04 / PRIVACY POLICY"
      title="Privacy Policy"
      subtitle="How Vroom & Gift collects, secures, and uses your Paddock Pass account, booking, and digital gift information."
      lastUpdated="December 9, 2026"
      activeTab="privacy"
      sections={PRIVACY_SECTIONS}
    />
  );
}
