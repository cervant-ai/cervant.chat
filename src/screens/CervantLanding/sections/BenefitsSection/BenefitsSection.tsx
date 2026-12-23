import { Link } from "react-router-dom";
import { Card, CardContent } from "../../../../components/ui/card";

type Logo = { name: string; src: string; className: string };

const TOOLS: Logo[] = [
  { name: "Calendly", src: "/integrations/calendly.svg", className: "w-14 md:w-16" },
  { name: "WooCommerce", src: "/integrations/woocommerce.svg", className: "w-16 md:w-20" },
  { name: "Clau", src: "/integrations/clau.svg", className: "w-20 md:w-24" },
  { name: "WordPress", src: "/integrations/wordpress.svg", className: "w-14 md:w-16" },
  { name: "Airtable", src: "/integrations/airtable.svg", className: "w-14 md:w-16" },
  { name: "SPIDI", src: "/integrations/spidi.svg", className: "w-20 md:w-24" },
  { name: "Odoo", src: "/integrations/odoo.svg", className: "w-24 md:w-28" },
  { name: "Stellar", src: "/stellar-logo.svg", className: "w-20 md:w-24" },
  { name: "Resend", src: "/integrations/resend.svg", className: "w-20 md:w-24" },
];

const CHANNELS: Logo[] = [
  { name: "WhatsApp", src: "/integrations/whatsapp.svg", className: "h-12" },
  { name: "Instagram", src: "/integrations/instagram.svg", className: "h-10" },
  { name: "Telegram", src: "/integrations/telegram.svg", className: "h-10" },
];

const HIGHLIGHTS = [
  {
    title: "Google Workspace",
    // Google's OAuth verification requires the homepage to explain why we request Calendar data
    description:
      "Conecta Google Calendar y Cervant consultará tus horarios ocupados para ofrecer citas disponibles a tus clientes, crear los eventos y enviar las invitaciones.",
    logos: [{ name: "Google Workspace", src: "/google-workspace-logo.svg", className: "h-14" }],
  },
  {
    title: "Tus canales de mensajería",
    description:
      "Atiende WhatsApp, Instagram y Telegram desde un solo panel, con respuestas de IA o de tu equipo.",
    logos: CHANNELS,
  },
];

const LogoImage = ({ name, src, className }: Logo): JSX.Element => (
  <img className={`${className} object-contain`} alt={name} src={src} />
);

export const BenefitsSection = (): JSX.Element => {
  return (
    <section className="w-full max-w-[1219px] mx-auto py-16 max-lg:px-6">
      <h2 className="text-4xl md:text-5xl md:leading-[56px] text-center font-normal max-w-3xl mx-auto">
        Conecta <span className="font-bold italic">Cervant</span> con tus herramientas favoritas
      </h2>
      <p className="mt-4 text-xl text-center font-light text-zinc-600">
        Integra los canales y sistemas que tu negocio ya usa.
      </p>

      {/* Two rows of five from lg up */}
      <ul className="mt-12 md:mt-16 mx-auto flex flex-wrap justify-center gap-4 md:gap-6 max-w-[496px] lg:max-w-4xl">
        {TOOLS.map((tool) => (
          <li
            key={tool.name}
            className="w-28 h-28 md:w-36 md:h-36 rounded-[25px] bg-zinc-100 flex items-center justify-center"
          >
            <LogoImage {...tool} />
          </li>
        ))}
        <li className="w-28 h-28 md:w-36 md:h-36 rounded-[25px] border-2 border-dashed border-zinc-300 flex md:max-lg:hidden items-center justify-center text-lg md:text-xl font-medium text-zinc-600">
          Y más
        </li>
      </ul>

      <p className="mt-8 md:mt-10 text-xl text-center font-light">
        ¿Usas otra herramienta o un sistema propio?{" "}
        <span className="font-medium">También podemos conectarlo.</span>{" "}
        <Link to="/contact" className="font-medium underline whitespace-nowrap">
          Cuéntanos cuál
        </Link>
      </p>

      <div className="mt-12 md:mt-20 grid grid-cols-1 md:grid-cols-2 gap-8">
        {HIGHLIGHTS.map(({ title, description, logos }) => (
          <Card
            key={title}
            className="rounded-[25px] bg-white border border-zinc-200 shadow-none"
          >
            <CardContent className="p-6 md:p-8">
              <div className="h-14 mb-6 flex items-center gap-4">
                {logos.map((logo) => (
                  <LogoImage key={logo.name} {...logo} />
                ))}
              </div>
              <h3 className="mb-3 text-2xl leading-tight font-medium">{title}</h3>
              <p className="text-lg leading-normal">{description}</p>
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  );
};
