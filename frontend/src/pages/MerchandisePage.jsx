import { useEffect, useState } from "react";
import SiteHeader from "../components/SiteHeader.jsx";
import SiteFooter from "../components/SiteFooter.jsx";
import Alert from "../components/ui/Alert.jsx";
import Button from "../components/ui/Button.jsx";
import Input from "../components/ui/Input.jsx";
import MerchandiseForm from "../components/merchandise/MerchandiseForm.jsx";
import { useAuth } from "../hooks/useAuth.js";
import { uploadUrl } from "../utils/urls.js";
import {
  createMerchandise,
  deleteMerchandise,
  getMerchandise,
  updateMerchandise,
  uploadMerchImage,
} from "../api/merchandise.js";

import capImg from "../assets/merch-cap.png";
import shirtImg from "../assets/merch-shirt.png";
import hoodieImg from "../assets/merch-hoodie.png";
import mugImg from "../assets/merch-mug.png";
import keychainImg from "../assets/merch-keychain.png";
import toteImg from "../assets/merch-tote.png";

const MERCH_IMAGE_MAP = {
  "vroom-cap": capImg,
  "vroom-tshirt": shirtImg,
  "racing-hoodie": hoodieImg,
  "vroom-mug": mugImg,
  "racing-keychain": keychainImg,
  "vroom-tote": toteImg,
};

const CATEGORIES = ["ALL", "APPAREL", "HEADWEAR", "ACCESSORIES"];

export default function MerchandisePage() {
  const { isAdmin } = useAuth();
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeCategory, setActiveCategory] = useState("ALL");
  const [search, setSearch] = useState("");
  const [cartCount, setCartCount] = useState(0);
  const [notice, setNotice] = useState("");
  const [error, setError] = useState("");
  const [editing, setEditing] = useState(null);
  const [confirmDeleteId, setConfirmDeleteId] = useState(null);

  useEffect(() => {
    let ignore = false;
    getMerchandise()
      .then((data) => {
        if (!ignore) {
          setItems(data.items ?? []);
          setError("");
        }
      })
      .catch((err) => {
        if (!ignore) setError(err.message);
      })
      .finally(() => {
        if (!ignore) setLoading(false);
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

  function openForm(item = {}) {
    setNotice("");
    setError("");
    setEditing(item);
  }

  async function handleCreate(data) {
    const res = await createMerchandise(data);
    setItems([...items, res.item]);
    setEditing(null);
    setNotice("Merchandise item added");
  }

  async function handleUpdate(data) {
    const res = await updateMerchandise(editing.id, data);
    setItems(items.map((it) => (it.id === res.item.id ? res.item : it)));
    setEditing(null);
    setNotice("Merchandise item updated");
  }

  async function handleDelete(id) {
    setError("");
    setNotice("");
    try {
      await deleteMerchandise(id);
      setItems(items.filter((it) => it.id !== id));
      setConfirmDeleteId(null);
      setNotice("Merchandise item deleted");
    } catch (err) {
      setError(err.message);
    }
  }

  async function handleImageUpload(item, e) {
    const file = e.target.files[0];
    if (!file) return;
    setError("");
    setNotice("");
    try {
      const form = new FormData();
      form.append("image", file);
      const res = await uploadMerchImage(item.id, form);
      setItems(items.map((it) => (it.id === res.item.id ? res.item : it)));
      setNotice(`Updated photo for ${item.name}`);
    } catch (err) {
      setError(err.message);
    }
  }

  const isEditingExisting = editing && editing.id;

  return (
    <div className="flex min-h-screen flex-col bg-[#fbf9f5] text-[#17181c]">
      <SiteHeader variant="home" cartCount={cartCount} />

      <main className="mx-auto flex w-full max-w-[1600px] flex-1 flex-col px-4 py-6 sm:px-6 lg:px-10 xl:px-12">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#e4e2de] pb-3 text-[11px] font-bold uppercase tracking-[1px] text-[#46464b]">
          <div className="font-display flex items-center gap-2">
            <span className="size-1.5 rounded-full bg-[#b3261e]" />
            <span>VROOM &amp; GIFT // PADDOCK ATELIER // DROP 01</span>
          </div>
          <span className="font-display">DISPATCH PRIORITY: T-0</span>
        </div>

        <div className="mt-6 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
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
            <div className="flex flex-wrap rounded-[4px] border border-[#e4e2dd] bg-white p-1">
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

            {isAdmin && (
              <Button className="h-[46px]" onClick={() => openForm()}>
                Add merch
              </Button>
            )}
          </div>
        </div>

        <div className="mt-4 flex flex-col gap-4">
          <Alert type="success">{notice}</Alert>
          <Alert>{error}</Alert>

          {isAdmin && editing && (
            <MerchandiseForm
              key={editing.id ?? "new"}
              initial={isEditingExisting ? editing : null}
              title={isEditingExisting ? "Edit merchandise" : "Add merchandise"}
              submitLabel={isEditingExisting ? "Save changes" : "Add merch"}
              onSubmit={isEditingExisting ? handleUpdate : handleCreate}
              onCancel={() => setEditing(null)}
            />
          )}
        </div>

        {loading && <p className="mt-6 text-[#626168]">Loading merchandise...</p>}

        <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4">
          {filteredItems.map((item, idx) => {
            const productSrc = item.image_path
              ? uploadUrl(item.image_path)
              : MERCH_IMAGE_MAP[item.image_key] || capImg;

            return (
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

                  <div className="relative mt-3 flex h-[190px] items-center justify-center overflow-hidden rounded-[2px] border border-[#e4e2de] bg-[#f4f1ea] p-4">
                    <img
                      src={productSrc}
                      alt={item.name}
                      loading="lazy"
                      decoding="async"
                      className="max-h-[150px] w-auto object-contain"
                    />
                    <span className="font-display absolute bottom-2 right-2 text-[10px] font-bold tracking-[1px] text-[#626168]">
                      STOCK: {item.stock ?? 50}
                    </span>
                  </div>

                  <p className="mt-3 line-clamp-2 text-[12px] leading-5 text-[#626168]">
                    {item.description}
                  </p>
                </div>

                <div className="mt-4 border-t border-[#e4e2dd] pt-3">
                  <div className="flex items-center justify-between">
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

                  {isAdmin && (
                    <div className="mt-3 flex flex-col gap-2 border-t border-[#e4e2dd] pt-3">
                      <label className="font-display flex cursor-pointer items-center justify-between text-[11px] font-bold uppercase text-[#46464b]">
                        <span>Upload Photo</span>
                        <input
                          type="file"
                          accept="image/jpeg,image/png,image/webp"
                          onChange={(e) => handleImageUpload(item, e)}
                          className="w-40 text-[11px] file:mr-2 file:cursor-pointer file:rounded-[4px] file:border-0 file:bg-[#17181c] file:px-2 file:py-1 file:text-[10px] file:font-bold file:text-white"
                        />
                      </label>

                      <div className="flex flex-wrap gap-2">
                        {confirmDeleteId === item.id ? (
                          <>
                            <Button
                              variant="danger"
                              onClick={() => handleDelete(item.id)}
                            >
                              Yes, delete
                            </Button>
                            <Button
                              variant="outline"
                              onClick={() => setConfirmDeleteId(null)}
                            >
                              Cancel
                            </Button>
                          </>
                        ) : (
                          <>
                            <Button
                              variant="outline"
                              onClick={() => openForm(item)}
                            >
                              Edit
                            </Button>
                            <Button
                              variant="ghost"
                              onClick={() => setConfirmDeleteId(item.id)}
                            >
                              Delete
                            </Button>
                          </>
                        )}
                      </div>
                    </div>
                  )}
                </div>
              </article>
            );
          })}
        </div>

        {!loading && filteredItems.length === 0 && (
          <p className="mt-8 text-center text-[#626168]">
            No merchandise matches your filter.
          </p>
        )}
      </main>

      <SiteFooter />
    </div>
  );
}
