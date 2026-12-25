import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import SiteHeader from "../components/SiteHeader.jsx";
import SiteFooter from "../components/SiteFooter.jsx";
import Alert from "../components/ui/Alert.jsx";
import Button from "../components/ui/Button.jsx";
import Input from "../components/ui/Input.jsx";
import {
  createGift,
  deleteGift,
  getMyGifts,
  redeemGift,
  updateGift,
} from "../api/gifts.js";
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

  const [gifts, setGifts] = useState([]);
  const [redeemCodeInput, setRedeemCodeInput] = useState("");
  const [editingGiftId, setEditingGiftId] = useState(null);
  const [editRecipientName, setEditRecipientName] = useState("");
  const [editMessage, setEditMessage] = useState("");
  const [editAmount, setEditAmount] = useState(50);

  const [notice, setNotice] = useState("");
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (!user) return;
    let ignore = false;
    getMyGifts()
      .then((data) => {
        if (!ignore) setGifts(data.gifts ?? []);
      })
      .catch(() => {});
    return () => {
      ignore = true;
    };
  }, [user]);

  async function handleSubmit(e) {
    e.preventDefault();
    setNotice("");
    setError("");
    setSubmitting(true);

    try {
      const data = await createGift({
        recipient_name: recipientName,
        recipient_email: recipientEmail,
        gift_type: "paddock_credit",
        amount,
        message,
        delivery_date: deliveryDate || null,
      });
      setCreatedCode(data.gift?.gift_code || "VG2026");
      setGifts([data.gift, ...gifts]);
      setNotice(
        `Gift pass created for ${recipientName} (${data.gift?.gift_code})!`
      );
    } catch (err) {
      setError(err.message || "Unable to send digital gift.");
    } finally {
      setSubmitting(false);
    }
  }

  async function handleRedeem(e) {
    e.preventDefault();
    setNotice("");
    setError("");
    try {
      const data = await redeemGift(redeemCodeInput);
      setGifts(
        gifts.map((g) => (g.id === data.gift.id ? data.gift : g))
      );
      setRedeemCodeInput("");
      setNotice(`Redeemed gift code ${data.gift.gift_code}!`);
    } catch (err) {
      setError(err.message);
    }
  }

  function startEdit(gift) {
    setEditingGiftId(gift.id);
    setEditRecipientName(gift.recipient_name);
    setEditMessage(gift.message || "");
    setEditAmount(Number(gift.amount));
    setNotice("");
    setError("");
  }

  async function handleSaveEdit(id) {
    setError("");
    setNotice("");
    try {
      const data = await updateGift(id, {
        recipient_name: editRecipientName,
        message: editMessage,
        amount: Number(editAmount),
      });
      setGifts(gifts.map((g) => (g.id === id ? data.gift : g)));
      setEditingGiftId(null);
      setNotice("Gift pass updated");
    } catch (err) {
      setError(err.message);
    }
  }

  async function handleDeleteGift(id) {
    setError("");
    setNotice("");
    try {
      await deleteGift(id);
      setGifts(gifts.filter((g) => g.id !== id));
      setNotice("Gift pass deleted");
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <div className="flex min-h-screen flex-col bg-[#fbf9f5] text-[#17181c]">
      <SiteHeader variant="home" />

      <main className="mx-auto flex w-full max-w-[1600px] flex-1 flex-col px-4 py-6 sm:px-6 lg:px-10 xl:px-12">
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

        {/* User Gifts CRUD & Redeem Section */}
        {user && (
          <section className="mt-10 border-t border-[#e4e2dd] pt-8">
            <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
              <div>
                <p className="font-display text-[11px] font-bold uppercase tracking-[1.2px] text-[#b3261e]">
                  MY GIFT VOUCHERS · USER CRUD
                </p>
                <h2 className="font-display mt-1 text-[24px] font-bold text-[#17181c]">
                  Sent &amp; Received Gifts
                </h2>
              </div>

              <form onSubmit={handleRedeem} className="flex flex-wrap gap-2">
                <input
                  type="text"
                  required
                  value={redeemCodeInput}
                  onChange={(e) => setRedeemCodeInput(e.target.value)}
                  placeholder="Enter code (VROOM-XXXX-XXXX)"
                  className="font-display h-[42px] w-60 rounded-[4px] border border-[#aca8a0] bg-white px-3 text-[13px] uppercase"
                />
                <Button type="submit" variant="dark" className="h-[42px]">
                  Redeem Code
                </Button>
              </form>
            </div>

            {gifts.length === 0 ? (
              <p className="mt-4 text-[14px] text-[#626168]">
                No gifts sent or received yet.
              </p>
            ) : (
              <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {gifts.map((gift) => {
                  const isSender = gift.sender_id === user.id;
                  const canModify = isSender && gift.status === "sent";
                  const isEditing = editingGiftId === gift.id;

                  return (
                    <article
                      key={gift.id}
                      className="flex flex-col justify-between rounded-[4px] border border-[#e4e2dd] bg-white p-5"
                    >
                      <div>
                        <div className="flex items-center justify-between">
                          <span className="font-display text-[12px] font-bold text-[#b3261e]">
                            {gift.gift_code}
                          </span>
                          <span
                            className={`font-display rounded-[2px] px-2 py-0.5 text-[10px] font-bold uppercase ${
                              gift.status === "redeemed"
                                ? "bg-emerald-50 text-emerald-700"
                                : "bg-[#fbf9f5] text-[#46464b]"
                            }`}
                          >
                            {gift.status}
                          </span>
                        </div>

                        {isEditing ? (
                          <div className="mt-3 flex flex-col gap-2">
                            <input
                              type="text"
                              value={editRecipientName}
                              onChange={(e) => setEditRecipientName(e.target.value)}
                              className="font-display h-9 rounded-[4px] border border-[#aca8a0] px-2.5 text-[13px]"
                            />
                            <input
                              type="number"
                              min="1"
                              value={editAmount}
                              onChange={(e) => setEditAmount(e.target.value)}
                              className="font-display h-9 rounded-[4px] border border-[#aca8a0] px-2.5 text-[13px]"
                            />
                            <input
                              type="text"
                              value={editMessage}
                              onChange={(e) => setEditMessage(e.target.value)}
                              className="font-display h-9 rounded-[4px] border border-[#aca8a0] px-2.5 text-[13px]"
                            />
                            <div className="flex gap-2">
                              <Button onClick={() => handleSaveEdit(gift.id)}>
                                Save
                              </Button>
                              <Button
                                variant="outline"
                                onClick={() => setEditingGiftId(null)}
                              >
                                Cancel
                              </Button>
                            </div>
                          </div>
                        ) : (
                          <>
                            <p className="font-display mt-2 text-[17px] font-bold">
                              To: {gift.recipient_name} — ${Number(gift.amount).toFixed(0)}
                            </p>
                            <p className="text-[12px] text-[#626168]">
                              {gift.recipient_email}
                            </p>
                            {gift.message && (
                              <p className="mt-2 text-[13px] italic text-[#46464b]">
                                &ldquo;{gift.message}&rdquo;
                              </p>
                            )}
                          </>
                        )}
                      </div>

                      {canModify && !isEditing && (
                        <div className="mt-4 flex gap-2 border-t border-[#e4e2dd] pt-3">
                          <Button
                            variant="outline"
                            onClick={() => startEdit(gift)}
                          >
                            Edit
                          </Button>
                          <Button
                            variant="ghost"
                            onClick={() => handleDeleteGift(gift.id)}
                          >
                            Delete
                          </Button>
                        </div>
                      )}
                    </article>
                  );
                })}
              </div>
            )}
          </section>
        )}
      </main>

      <SiteFooter />
    </div>
  );
}
