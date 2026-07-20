import { Truck, RotateCcw, ShieldCheck, Headset } from "lucide-react";

const items = [
  { icon: Truck, title: "Envío en 24-48 h", text: "Gratis desde 50 €" },
  { icon: RotateCcw, title: "Devolución fácil", text: "30 días para cambios" },
  { icon: ShieldCheck, title: "Pago seguro", text: "Cifrado SSL y 3D Secure" },
  { icon: Headset, title: "Atención cercana", text: "Soporte de lunes a viernes" },
];

export function USPBar() {
  return (
    <section className="border-y border-line bg-paper-card">
      <div className="container-wide grid grid-cols-2 gap-x-6 gap-y-6 py-8 lg:grid-cols-4">
        {items.map(({ icon: Icon, title, text }) => (
          <div key={title} className="flex items-center gap-3">
            <div className="grid h-11 w-11 flex-none place-items-center rounded-full bg-brand-soft text-brand">
              <Icon size={20} strokeWidth={1.8} />
            </div>
            <div>
              <p className="text-sm font-semibold leading-tight">{title}</p>
              <p className="text-xs text-ink-muted">{text}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
