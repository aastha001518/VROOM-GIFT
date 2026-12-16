import { useEffect, useState } from "react";
import SiteHeader from "../components/SiteHeader.jsx";
import SiteFooter from "../components/SiteFooter.jsx";
import Alert from "../components/ui/Alert.jsx";
import Button from "../components/ui/Button.jsx";
import Input from "../components/ui/Input.jsx";
import { apiRequest } from "../api/client.js";

const FALLBACK_ITEMS = [
  {
    id: 1,
    name: "Vroom Racing Cap",
    category: "Headwear",
    price: 38,
    badge: "POPULAR",
    description: "Structured motorsport twill cap with crimson apex stitch.",
    code: "ED-01/CAP",
  },
  {
    id: 2,
    name: "Vroom T-Shirt",
    category: "Apparel",
    price: 45,
    badge: "VERIFIED",
    description: "Heavyweight cotton tee featuring Swiss telemetry print.",
    code: "ED-02/TEE",
  },
  {
    id: 3,
    name: "Racing Hoodie",
    category: "Apparel",
    price: 88,
    badge: "NEW DROP",
    description: "Brushed fleece paddock hoodie with contrast seam detailing.",
    code: "ED-03/HOD",
  },
  {
    id: 4,
    name: "Vroom Mug",
    category: "Accessories",
    price: 24,
    badge: "CERAMIC",
    description: "Matte ceramic mug calibrated for morning race telemetry.",
    code: "ED-04/MUG",
  },
  {
    id: 5,
    name: "Racing Keychain",
    category: "Accessories",
    price: 18,
    badge: "ESSENTIAL",
    description: "Machined anodized aluminum paddock pass keyring.",
    code: "ED-05/KEY",
  },
  {
    id: 6,
    name: "Vroom Tote Bag",
    category: "Accessories",
    price: 32,
    badge: "CANVAS",
    description: "Heavy canvas race-day carryall with interior bottle sleeve.",
    code: "ED-06/BAG",
  },
];

const CATEGORIES = ["ALL", "APPAREL", "HEADWEAR", "ACCESSORIES"];

export default function MerchandisePage() {
  const [items, setItems] = useState(FALLBACK_ITEMS);
  const [activeCategory, setActiveCategory] = useState("ALL");
  const [search, setSearch] = useState("");
  const [cartCount, setCartCount] = useState(0);
  const [notice, setNotice] = useState("");

  useEffect(() => {
    let ignore = false;
    apiRequest("/api/merchandise")
      .then((data) => {
        if (!ignore && Array.isArray(data.items) && data.items.length > 0) {
          setItems(data.items);
        }
      })
      .catch(() => {
        // Keep fallback items if backend is offline
      });
    return () => {
      ignore = true;
    };
  }, []);

  const filteredItems = items.filter((item) => {
    const matchesCategory =
      activeCategory === "ALL" ||
      (item.category || "").toUpperCase() === activeCategory;
    const matchesSearch =
      !search.trim() ||
      item.name.toLowerCase().includes(search.trim().toLowerCase()) ||
      (item.description || "").toLowerCase().includes(search.trim().toLowerCase());
    return matchesCategory && matchesSearch;
  });

  function handleAddToCart(item) {
    setCartCount((c) => c + 1);
    setNotice(`Added "${item.name}" to your bag.`);
  }

  return (
    <div className="flex min-h-screen flex-col bg-[#fbf9f5] text-[#17181c]">
      <SiteHeader variant="home" cartCount={cartCount} />

      <main className="mx-auto flex w-full max-w-[1280px] flex-1 flex-col px-6 py-6 md:px-[40px]">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#e4e2de] pb-3 text-[11px] font-bold uppercase tracking-[1px] text-[#46464b]">
          <div className="font-display flex items-center gap-2">
            <span className="size-1.5 rounded-full bg-[#b3261e]" />
            <span>VROOM &amp; GIFT // PADDOCK ATELIER // DROP 01</span>
          </div>
          <span className="font-display">DISPATCH PRIORITY: T-0</span>
        </div>

        <div className="mt-6 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <h1 className="font-display text-[30px] font-bold uppercase tracking-[-0.8px] text-[#17181c] sm:text-[36px]">
              VROOM &amp; GIFT MERCHANDISE
            </h1>
            <p className="mt-1 max-w-[520px] text-[14px] leading-6 text-[#626168]">
              Take the racing experience home. Official motorsport-grade apparel
              and paddock artifacts.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div className="flex rounded-[4px] border border-[#e4e2dd] bg-white p-1">
              {CATEGORIES.map((category) => (
                <button
                  key={category}
                  type="button"
                  onClick={() => setActiveCategory(category)}
                  className={`font-display cursor-pointer rounded-[2px] px-3 py-1.5 text-[11px] font-bold uppercase tracking-[0.8px] transition ${
                    activeCategory === category
                      ? "bg-[#17181c] text-white"
                      : "text-[#46464b] hover:text-[#17181c]"
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>

            <div className="w-full sm:w-[220px]">
              <Input
                id="search-merch"
                type="search"
                placeholder="Search products..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
          </div>
        </div>

        <div className="mt-4">
          <Alert type="success">{notice}</Alert>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {filteredItems.map((item, idx) => (
            <article
              key={item.id}
              className="flex flex-col justify-between rounded-[4px] border border-[#e4e2dd] bg-white p-4"
            >
              <div>
                <div className="flex items-center justify-between text-[11px] font-bold uppercase tracking-[0.8px]">
                  <span className="font-display text-[#626168]">
                    #0{idx + 1} // {item.category}
                  </span>
                  <span
                    className={`font-display rounded-[2px] px-2 py-0.5 text-[10px] ${
                      item.badge === "POPULAR" ||
                      item.badge === "NEW DROP" ||
                      item.badge === "ESSENTIAL" ||
                      item.badge === "LIMITED"
                        ? "bg-[#b3261e] text-white"
                        : "border border-[#e4e2dd] bg-[#fbf9f5] text-[#46464b]"
                    }`}
                  >
                    {item.badge || "OFFICIAL"}
                  </span>
                </div>

                <div className="mt-3 flex h-[170px] flex-col items-center justify-center rounded-[2px] border border-[#e4e2de] bg-[#f4f1ea] p-4 text-center">
                  <span className="font-display text-[13px] font-bold uppercase tracking-[1.4px] text-[#17181c]">
                    {item.name}
                  </span>
                  <p className="mt-2 max-w-[240px] text-[12px] leading-5 text-[#626168]">
                    {item.description}
                  </p>
                  <span className="font-display mt-3 text-[10px] font-bold tracking-[1px] text-[#626168]">
                    {item.code || `ED-0${idx + 1}`}
                  </span>
                </div>
              </div>

              <div className="mt-4 flex items-center justify-between">
                <div>
                  <h2 className="font-display text-[16px] font-bold text-[#17181c]">
                    {item.name}
                  </h2>
                  <p className="font-display text-[14px] font-bold text-[#b3261e]">
                    ${Number(item.price).toFixed(2)}
                  </p>
                </div>

                <Button variant="dark" onClick={() => handleAddToCart(item)}>
                  + Add
                </Button>
              </div>
            </article>
          ))}
        </div>

        {filteredItems.length === 0 && (
          <p className="mt-8 text-center text-[#626168]">
            No merchandise matches your filter.
          </p>
        )}
      </main>

      <SiteFooter />
    </div>
  );
}
