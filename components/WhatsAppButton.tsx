// components/WhatsAppButton.tsx

const phoneNumber = "+923469724975"; 

const message = encodeURIComponent(
  "Hi! I’d like to ask about your Mano gift baskets."
);

export default function WhatsAppButton() {
  const url = `https://wa.me/${phoneNumber}?text=${message}`;

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-4 right-4 z-30 flex items-center gap-2 rounded-full bg-[#25D366] px-4 py-2 shadow-lg text-white text-sm font-semibold hover:bg-[#1ebe5b] transition transform hover:-translate-y-0.5"
    >
      {/* Simple WhatsApp icon */}
      <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-white/10 border border-white/30">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 32 32"
          className="h-4 w-4"
          aria-hidden="true"
        >
          <path
            fill="currentColor"
            d="M16.01 5.33A10.64 10.64 0 0 0 5.33 15.99c0 1.87.49 3.69 1.43 5.29L5 27l6-1.73a10.7 10.7 0 0 0 5.01 1.28h.01A10.64 10.64 0 0 0 26.67 16 10.63 10.63 0 0 0 16.01 5.33Zm5.64 14.78c-.24.68-1.2 1.29-1.66 1.33-.43.04-.99.06-1.6-.1-.37-.1-.84-.27-1.45-.53-2.55-1.11-4.2-3.7-4.33-3.87-.13-.18-1.03-1.37-1.03-2.61 0-1.24.65-1.85.88-2.1.24-.25.52-.31.7-.31h.5c.16 0 .38-.06.6.46.23.55.78 1.9.85 2.04.07.15.11.32.02.5-.09.18-.13.29-.26.45-.13.15-.27.34-.39.46-.13.13-.26.27-.11.52.15.25.67 1.1 1.45 1.78 1 0.9 1.84 1.19 2.1 1.32.26.13.41.11.56-.07.15-.18.65-.76.82-1.02.17-.26.35-.22.6-.13.25.09 1.6.76 1.87.9.28.13.46.2.53.3.07.1.07.69-.17 1.37Z"
          />
        </svg>
      </span>
      <span>Contact to order</span>
    </a>
  );
}
