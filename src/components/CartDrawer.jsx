import { useState } from "react";
import emailjs from "@emailjs/browser";
import "./CartDrawer.css";

const EMAILJS_SERVICE_ID = "service_43tmz5c";
const EMAILJS_TEMPLATE_ID = "template_kn5ngof";
const EMAILJS_PUBLIC_KEY = "RN6VId06PXvwqqwE9";
const TARGET_EMAIL = "ossianmihai5@gmail.com";

function buildGlovoPayload(items, totalPrice, phone, notes) {
  return {
    channel: "glovo_ready",
    customerPhone: phone,
    notes,
    totalLei: totalPrice,
    items: items.map((item) => ({
      id: item.id,
      name: item.name,
      quantity: item.quantity,
      unitPriceLei: item.price,
    })),
  };
}

function CartDrawer({
  isOpen,
  onClose,
  items,
  onUpdateQty,
  onRemoveItem,
  onClearCart,
}) {
  const [phone, setPhone] = useState("");
  const [notes, setNotes] = useState("");
  const [status, setStatus] = useState(null);
  const [isSending, setIsSending] = useState(false);

  if (!isOpen) return null;

  const totalPrice = items.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0,
  );

  const formatOrderSummary = () => {
    const lines = items.map(
      (item) =>
        `- ${item.quantity}x ${item.name} (${item.price} lei/buc) = ${
          item.price * item.quantity
        } lei`,
    );
    return [
      "Comandă nouă - Black and White Pizzeria:",
      ...lines,
      `Total: ${totalPrice} lei`,
      `Telefon client: ${phone || "nespecificat"}`,
      `Observații: ${notes || "fără observații"}`,
    ].join("\n");
  };

  const handleSubmitOrder = async (e) => {
    e.preventDefault();
    if (items.length === 0 || isSending) return;

    setIsSending(true);
    setStatus(null);

    const summaryText = formatOrderSummary();
    const glovoPreview = buildGlovoPayload(items, totalPrice, phone, notes);

    try {
      await emailjs.send(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        {
          to_email: TARGET_EMAIL,
          order_summary: summaryText,
          total_price: `${totalPrice} lei`,
          customer_phone: phone || "nespecificat",
          customer_notes: notes || "fără observații",
          glovo_payload_json: JSON.stringify(glovoPreview),
        },
        { publicKey: EMAILJS_PUBLIC_KEY },
      );

      setStatus({
        type: "success",
        text: `Comanda a fost trimisă prin email către ${TARGET_EMAIL}.`,
      });
      onClearCart();
      setPhone("");
      setNotes("");
    } catch {
      setStatus({
        type: "error",
        text: "Nu s-a putut trimite emailul. Verifică cheile EmailJS din CartDrawer.jsx.",
      });
    } finally {
      setIsSending(false);
    }
  };

  return (
    <div className="cart-backdrop" onClick={onClose}>
      <aside
        className="cart-drawer"
        aria-label="Coș de cumpărături"
        onClick={(e) => e.stopPropagation()}
      >
        <div>
          <div className="cart-header">
            <h3>Coșul tău</h3>
            <button
              type="button"
              className="cart-close-btn"
              onClick={onClose}
              aria-label="Închide coșul"
            >
              ×
            </button>
          </div>

          <div className="cart-items">
            {items.length === 0 ? (
              <p className="cart-empty">
                Coșul este gol. Adaugă produse din secțiunea Comandă.
              </p>
            ) : (
              items.map((item) => (
                <div className="cart-item" key={item.id}>
                  <div className="cart-item-info">
                    <span className="cart-item-name">{item.name}</span>
                    <span className="cart-item-sub">
                      {item.price * item.quantity} lei ({item.price} lei/buc)
                    </span>
                  </div>
                  <div className="cart-item-actions">
                    <button
                      type="button"
                      className="cart-qty-btn"
                      onClick={() => onUpdateQty(item.id, item.quantity - 1)}
                    >
                      −
                    </button>
                    <span className="cart-qty-val">{item.quantity}</span>
                    <button
                      type="button"
                      className="cart-qty-btn"
                      onClick={() => onUpdateQty(item.id, item.quantity + 1)}
                    >
                      +
                    </button>
                    <button
                      type="button"
                      className="cart-remove-btn"
                      onClick={() => onRemoveItem(item.id)}
                    >
                      Șterge
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        <form className="cart-form" onSubmit={handleSubmitOrder}>
          <input
            type="tel"
            className="cart-input"
            placeholder="Telefon contact (opțional)"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
          />
          <textarea
            className="cart-textarea"
            placeholder="Detalii comandă / observații..."
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
          />

          <div className="cart-total-row">
            <span>Total</span>
            <span>{totalPrice} lei</span>
          </div>

          {status && (
            <div className="cart-status" role="status">
              {status.text}
            </div>
          )}

          <button
            type="submit"
            className="cart-submit-btn"
            disabled={items.length === 0 || isSending}
          >
            {isSending ? "Se trimite..." : "Trimite comanda"}
          </button>
        </form>
      </aside>
    </div>
  );
}

export default CartDrawer;
