import { useState } from "react";
import { Link } from "react-router-dom";
import SiteHeader from "../components/SiteHeader.jsx";
import SiteFooter from "../components/SiteFooter.jsx";
import Alert from "../components/ui/Alert.jsx";
import Button from "../components/ui/Button.jsx";
import Input from "../components/ui/Input.jsx";
import { apiRequest } from "../api/client.js";
import { useAuth } from "../hooks/useAuth.js";

const AMOUNTS = [25, 50, 100];

export default function GiftPage() {
  const { user } = useAuth();
  const [recipientName, setRecipientName] = useState("Alex");
  const [recipientEmail, setRecipientEmail] = useState("");
  const [amount, setAmount] = useState(50);
  const [message, setMessage] = useState("Enjoy the Race Experience!");
  const [deliveryDate, setDeliveryDate] = useState("");
  const [createdCode, setCreatedCode] = useState("VG2026");
  const [notice, setNotice] = useState("");
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setNotice("");
    setError("");
    setSubmitting(true);

    try {
      const data = await apiRequest("/api/gifts", {
        method: "POST",
        body: JSON.stringify({
          recipient_name: recipientName,
          recipient_email: recipientEmail,
          gift_type: "paddock_credit",
          amount,
          message,
          delivery_date: deliveryDate || null,
        }),
      });
      setCreatedCode(data.gift?.gift_code || "VG2026");
      setNotice(
        `Gift pass created for ${recipientName} (${data.gift?.gift_code})!`
      );
    } catch (err) {
      setError(err.message || "Unable to send digital gift.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="flex min-h-screen flex-col bg-[#fbf9f5] text-[#17181c]">
      <SiteHeader variant="home" />

      <main className="mx-auto flex w-full max-w-[1280px] flex-1 flex-col px-6 py-6 md:px-[40px]">
        <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-[#e4e2de] pb-4">
          <div>
            <p className="font-display text-[11px] font-bold uppercase tracking-[1.2px] text-[#b3261e]">
              VROOM &amp; GIFT // PADDOCK ATELIER // DIGITAL GIFT
            </p>
            <h1 className="font-display mt-1 text-[30px] font-bold uppercase tracking-[-0.8px] text-[#17181c] sm:text-[36px]">
              GIVE THEM THE THRILL
            </h1>
          </div>
          <p className="text-[14px] text-[#626168]">
            Send a motorsports hospitality experience to someone special.
          </p>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Left Form */}
          <form
            onSubmit={handleSubmit}
            className="flex flex-col justify-between gap-5 rounded-[4px] border border-[#e4e2dd] bg-white p-6 lg:col-span-5"
          >
            <div className="flex flex-col gap-4">
              <div className="border-b border-[#e4e2dd] pb-3">
                <p className="font-display text-[12px] font-bold uppercase tracking-[1px] text-[#17181c]">
                  CREATE A GIFT
                </p>
                <p className="text-[11px] uppercase tracking-[0.8px] text-[#626168]">
                  SPECIFY RECIPIENT &amp; ALLOCATION
                </p>
              </div>

              <Alert type="success">{notice}</Alert>
              <Alert>{error}</Alert>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <Input
                  id="gift-recipient-name"
                  label="Recipient Name"
                  required
                  value={recipientName}
                  onChange={(e) => setRecipientName(e.target.value)}
                  placeholder="e.g. Alex"
                />
                <Input
                  id="gift-recipient-email"
                  type="email"
                  label="Recipient Email"
                  required
                  value={recipientEmail}
                  onChange={(e) => setRecipientEmail(e.target.value)}
                  placeholder="alex@example.com"
                />
              </div>

              <div>
                <div className="mb-1.5 flex items-center justify-between">
                  <span className="font-display text-[11px] font-bold uppercase tracking-[1.15px] text-[#17181c]">
                    VOUCHER ALLOCATION
                  </span>
                  <span className="font-display text-[10px] font-bold uppercase tracking-[0.8px] text-[#b3261e]">
                    AUTHORIZED VALUE
                  </span>
                </div>
                <div className="grid grid-cols-3 gap-2">
                  {AMOUNTS.map((val) => (
                    <button
                      key={val}
                      type="button"
                      onClick={() => setAmount(val)}
                      className={`font-display cursor-pointer rounded-[4px] border py-2.5 text-[16px] font-bold transition ${
                        amount === val
                          ? "border-[#b3261e] bg-white text-[#b3261e]"
                          : "border-[#e4e2dd] bg-[#fbf9f5] text-[#17181c] hover:border-[#17181c]"
                      }`}
                    >
                      ${val}
                    </button>
                  ))}
                </div>
              </div>

              <Input
                id="gift-message"
                label="Entitlement Message"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Write a note..."
              />

              <Input
                id="gift-delivery-date"
                type="date"
                label="Scheduled Delivery Date (Optional)"
                value={deliveryDate}
                onChange={(e) => setDeliveryDate(e.target.value)}
              />
            </div>

            {user ? (
              <Button type="submit" disabled={submitting} className="h-[48px] w-full">
                {submitting ? "Creating gift pass..." : "Create Gift Pass"}
              </Button>
            ) : (
              <Button as={Link} to="/login" className="h-[48px] w-full">
                Log in to send gift pass
              </Button>
            )}
          </form>

          {/* Right Live Pass Preview */}
          <section className="flex flex-col justify-between rounded-[4px] border border-[#e4e2dd] bg-[#f4f1ea] p-6 lg:col-span-7">
            <div className="flex items-center justify-between text-[11px] font-bold uppercase tracking-[1px]">
              <span className="font-display text-[#17181c]">
                LIVE PASS PREVIEW{" "}
                <span className="ml-2 rounded-[2px] bg-[#e4e2dd] px-2 py-0.5 text-[#46464b]">
                  SERIAL: {createdCode}
                </span>
              </span>
              <span className="font-display rounded-[2px] border border-[#e4e2dd] bg-white px-2.5 py-1 text-[10px] text-[#17181c]">
                AUTHENTICATION STAMP: ACTIVE
              </span>
            </div>

            <div className="my-8 rounded-[6px] border border-[#e4e2dd] border-t-4 border-t-[#b3261e] bg-white p-6 shadow-sm">
              <div className="flex items-start justify-between gap-4 border-b border-dashed border-[#e4e2dd] pb-5">
                <div>
                  <p className="font-display text-[10px] font-bold uppercase tracking-[1.2px] text-[#b3261e]">
                    VROOM &amp; GIFT // PADDOCK PASS
                  </p>
                  <h2 className="font-display mt-1 text-[24px] font-bold tracking-[-0.5px] text-[#17181c]">
                    VROOM &amp; GIFT
                  </h2>
                  <p className="text-[11px] uppercase tracking-[1px] text-[#626168]">
                    EXPERIENCE GIFT VOUCHER
                  </p>
                </div>

                <span className="font-display rounded-[2px] bg-[#17181c] px-2.5 py-1 text-[10px] font-bold uppercase tracking-[1px] text-white">
                  OFFICIAL PASS
                </span>
              </div>

              <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <p className="font-display text-[10px] font-bold uppercase tracking-[1px] text-[#626168]">
                    RECIPIENT SPECIFICATION
                  </p>
                  <p className="font-display mt-1 text-[18px] font-bold text-[#17181c]">
                    For: {recipientName || "Guest"}
                  </p>
                  <div className="mt-3 rounded-[4px] border border-[#e4e2dd] bg-[#fbf9f5] p-3">
                    <p className="font-display text-[10px] font-bold uppercase tracking-[0.8px] text-[#626168]">
                      ENTITLEMENT MESSAGE
                    </p>
                    <p className="mt-1 text-[13px] italic text-[#b3261e]">
                      &ldquo;{message || "See you on the grid!"}&rdquo;
                    </p>
                  </div>
                </div>

                <div className="flex flex-col items-center justify-center rounded-[4px] border border-[#e4e2dd] bg-[#fbf9f5] p-4 text-center">
                  <span className="font-display text-[10px] font-bold uppercase tracking-[1px] text-[#626168]">
                    AUTHORIZED VALUE
                  </span>
                  <span className="font-display mt-1 text-[38px] font-bold leading-none text-[#17181c]">
                    ${amount}
                  </span>
                  <span className="font-display mt-2 text-[10px] font-bold uppercase tracking-[1px] text-[#b3261e]">
                    CREDIT APPLIED
                  </span>
                  <span className="mt-1 text-[10px] uppercase tracking-[0.8px] text-[#626168]">
                    VALID ALL GRAND PRIX
                  </span>
                </div>
              </div>

              <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-[#e4e2dd] pt-4">
                <span className="font-display text-[10px] font-bold uppercase tracking-[1px] text-[#626168]">
                  SERIES SPEC // ATELIER AUTHENTICATED
                </span>
                <span className="font-display text-[14px] font-bold text-[#b3261e]">
                  Code: {createdCode}
                </span>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 rounded-[4px] border border-[#e4e2dd] bg-white px-4 py-3 text-[12px] text-[#46464b]">
              <span>
                Instant digital delivery via email · Transferable paddock credit
              </span>
              <span className="font-display text-[11px] font-bold uppercase tracking-[0.8px] text-[#17181c]">
                REDEEMABLE WORLDWIDE
              </span>
            </div>
          </section>
        </div>
      </main>

      <SiteFooter />
    </div>
  );
}
