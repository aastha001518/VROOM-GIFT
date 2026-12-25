import { useState } from "react";
import Alert from "../ui/Alert.jsx";
import Button from "../ui/Button.jsx";
import Input from "../ui/Input.jsx";
import { validateMerchandise } from "../../utils/validators.js";

export default function MerchandiseForm({
  initial,
  title,
  submitLabel,
  onSubmit,
  onCancel,
}) {
  const [form, setForm] = useState({
    name: initial?.name ?? "",
    category: initial?.category ?? "Apparel",
    price: initial?.price ?? "",
    badge: initial?.badge ?? "NEW DROP",
    stock: initial?.stock ?? 50,
    image_key: initial?.image_key ?? "vroom-cap",
    description: initial?.description ?? "",
  });
  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setServerError("");

    const nextErrors = validateMerchandise(form);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    setSubmitting(true);
    try {
      await onSubmit({
        ...form,
        name: form.name.trim(),
        price: Number(form.price),
        stock: Number(form.stock || 0),
      });
    } catch (error) {
      setServerError(error.message);
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="mb-6 rounded-[4px] border border-[#e4e2dd] bg-white p-6">
      <h2 className="font-display text-[18px] font-bold uppercase tracking-[-0.2px] text-[#17181c]">
        {title}
      </h2>

      <form onSubmit={handleSubmit} noValidate className="mt-4 flex flex-col gap-4">
        <Alert>{serverError}</Alert>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <Input
            id="merch-name"
            name="name"
            label="Product Name"
            placeholder="e.g. Paddock Pit Jacket"
            value={form.name}
            onChange={handleChange}
            error={errors.name}
          />
          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="merch-category"
              className="font-display text-[11px] font-bold uppercase tracking-[1.15px] text-[#17181c]"
            >
              Category
            </label>
            <select
              id="merch-category"
              name="category"
              value={form.category}
              onChange={handleChange}
              className="font-display h-[46px] w-full rounded-[4px] border border-[#aca8a0] bg-[#fbf9f5] px-3.5 text-[14px] text-[#17181c] outline-none focus:border-[#17181c]"
            >
              <option value="Apparel">Apparel</option>
              <option value="Headwear">Headwear</option>
              <option value="Accessories">Accessories</option>
            </select>
          </div>
          <Input
            id="merch-price"
            name="price"
            type="number"
            min="0"
            step="0.01"
            label="Price ($)"
            placeholder="e.g. 49.00"
            value={form.price}
            onChange={handleChange}
            error={errors.price}
          />
          <Input
            id="merch-badge"
            name="badge"
            label="Badge"
            placeholder="e.g. NEW DROP"
            value={form.badge}
            onChange={handleChange}
          />
          <Input
            id="merch-stock"
            name="stock"
            type="number"
            min="0"
            label="Stock"
            value={form.stock}
            onChange={handleChange}
            error={errors.stock}
          />
          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="merch-image-key"
              className="font-display text-[11px] font-bold uppercase tracking-[1.15px] text-[#17181c]"
            >
              Default Illustration
            </label>
            <select
              id="merch-image-key"
              name="image_key"
              value={form.image_key}
              onChange={handleChange}
              className="font-display h-[46px] w-full rounded-[4px] border border-[#aca8a0] bg-[#fbf9f5] px-3.5 text-[14px] text-[#17181c] outline-none focus:border-[#17181c]"
            >
              <option value="vroom-cap">Vroom Racing Cap</option>
              <option value="vroom-tshirt">Vroom T-Shirt</option>
              <option value="racing-hoodie">Racing Hoodie</option>
              <option value="vroom-mug">Vroom Mug</option>
              <option value="racing-keychain">Racing Keychain</option>
              <option value="vroom-tote">Vroom Tote Bag</option>
            </select>
          </div>
        </div>

        <div className="flex flex-col gap-1.5">
          <label
            htmlFor="merch-description"
            className="font-display text-[11px] font-bold uppercase tracking-[1.15px] text-[#17181c]"
          >
            Description
          </label>
          <textarea
            id="merch-description"
            name="description"
            rows={2}
            placeholder="Product specifications..."
            value={form.description}
            onChange={handleChange}
            className="font-display w-full rounded-[4px] border border-[#aca8a0] bg-[#fbf9f5] p-3 text-[14px] text-[#17181c] outline-none placeholder:text-[#626168] focus:border-[#17181c]"
          />
        </div>

        <div className="flex flex-col gap-3 sm:flex-row">
          <Button type="submit" disabled={submitting}>
            {submitting ? "Saving..." : submitLabel}
          </Button>
          <Button type="button" variant="outline" onClick={onCancel}>
            Cancel
          </Button>
        </div>
      </form>
    </div>
  );
}
