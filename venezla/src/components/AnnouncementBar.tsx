const messages = [
  "Envío gratis a partir de 50 € · Entrega en 24-48 h",
  "Devoluciones gratuitas hasta 30 días",
  "Nueva colección deporte ya disponible",
];

export function AnnouncementBar() {
  return (
    <div className="bg-ink text-white">
      <div className="container-wide flex h-9 items-center justify-center overflow-hidden text-center text-[13px]">
        <div className="mask-fade-x flex w-full items-center justify-center gap-16">
          {messages.map((m, i) => (
            <span key={i} className={i > 0 ? "hidden sm:inline" : ""}>
              {m}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
