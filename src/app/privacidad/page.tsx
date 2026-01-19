import type { Metadata } from "next";
import Link from "next/link";
import { site } from "@/config/site";

export const metadata: Metadata = {
  title: "Política de Privacidad",
  description:
    "Cómo recopilamos, usamos y protegemos tus datos en los servicios de asistencia y vulcanización móvil.",
  alternates: { canonical: `${site.webUrl}/privacidad` },
};

export default function PrivacyPage() {
  return (
    <main className="container-app py-12 sm:py-16">
      <div className="mx-auto max-w-3xl space-y-8">
        <header className="space-y-2">
          <p className="text-xs font-semibold uppercase tracking-wide text-amber-300">
            Legal
          </p>
          <h1 className="text-3xl sm:text-4xl font-extrabold">
            Política de Privacidad
          </h1>
          <p className="text-sm text-zinc-400">VulcaExpress 24/7</p>
          <p className="text-sm text-zinc-400">
            Última actualización: 18 de enero de 2026
          </p>
        </header>

        <p className="text-zinc-300 leading-relaxed">
          En VulcaExpress 24/7 respetamos y protegemos la privacidad de nuestros
          usuarios y clientes. Esta Política de Privacidad explica qué datos
          personales recopilamos, cómo los utilizamos y cuáles son tus derechos,
          conforme a la Ley N° 19.628 sobre Protección de la Vida Privada.
        </p>

        <section className="space-y-3">
          <h2 className="text-xl font-semibold">1. Datos que recopilamos</h2>
          <p className="text-zinc-300 mb-3">
            Podemos recopilar los siguientes datos personales cuando utilizas
            nuestro sitio web o solicitas nuestros servicios:
          </p>
          <ul className="space-y-2 pl-5 text-zinc-300">
            <li>
              <strong>Datos de contacto:</strong> nombre, número telefónico y,
              opcionalmente, correo electrónico.
            </li>
            <li>
              <strong>Datos de ubicación:</strong> ubicación aproximada
              necesaria para coordinar el despacho de la unidad móvil.
            </li>
            <li>
              <strong>Información del vehículo:</strong> datos básicos que el
              cliente entregue voluntariamente para la correcta prestación del
              servicio.
            </li>
            <li>
              <strong>Datos de uso del sitio web:</strong> información técnica y
              estadística de navegación (por ejemplo, dirección IP anonimizada,
              tipo de dispositivo, páginas visitadas), mediante herramientas de
              analítica.
            </li>
          </ul>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-semibold">
            2. Finalidad del tratamiento de los datos
          </h2>
          <p className="text-zinc-300 mb-3">
            Los datos personales recopilados se utilizan únicamente para los
            siguientes fines:
          </p>
          <ul className="space-y-2 pl-5 text-zinc-300">
            <li>
              Coordinar y prestar el servicio de vulcanización móvil o
              asistencia en ruta solicitado.
            </li>
            <li>Contactar al cliente antes, durante o después del servicio.</li>
            <li>Gestionar consultas, soporte y postventa.</li>
            <li>
              Mejorar la experiencia de usuario, la seguridad y el
              funcionamiento del sitio web.
            </li>
            <li>
              Cumplir obligaciones legales, administrativas o tributarias cuando
              corresponda.
            </li>
          </ul>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-semibold">3. Base de legitimación</h2>
          <p className="text-zinc-300">
            El tratamiento de los datos se realiza sobre la base del
            consentimiento del usuario, otorgado al contactarnos por teléfono,
            WhatsApp o a través del sitio web, y/o por ser necesario para la
            ejecución del servicio solicitado.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-semibold">
            4. Comunicación y almacenamiento de datos
          </h2>
          <ul className="space-y-2 pl-5 text-zinc-300">
            <li>No vendemos ni cedemos datos personales a terceros.</li>
            <li>
              Los datos solo pueden ser compartidos con proveedores de servicios
              tecnológicos (por ejemplo, hosting o analítica web),
              exclusivamente para el correcto funcionamiento del sitio, bajo
              compromisos de confidencialidad.
            </li>
            <li>
              Los datos podrán ser entregados a autoridades competentes
              únicamente cuando exista una obligación legal.
            </li>
          </ul>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-semibold">
            5. Derechos del titular de los datos
          </h2>
          <p className="text-zinc-300 mb-3">
            De acuerdo con la Ley N° 19.628, el usuario puede ejercer los
            siguientes derechos:
          </p>
          <ul className="space-y-2 pl-5 text-zinc-300">
            <li>Acceder a sus datos personales.</li>
            <li>
              Solicitar la rectificación o actualización de datos incorrectos.
            </li>
            <li>Solicitar la eliminación de sus datos cuando corresponda.</li>
            <li>
              Oponerse al tratamiento de sus datos en los casos que la ley
              permite.
            </li>
          </ul>
          <p className="text-zinc-300 mt-3">
            Para ejercer estos derechos, puedes contactarnos a través del número
            telefónico publicado en el sitio o mediante nuestros canales
            oficiales.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-semibold">
            6. Seguridad de la información
          </h2>
          <p className="text-zinc-300">
            Aplicamos medidas técnicas y organizativas razonables para proteger
            los datos personales, incluyendo cifrado en tránsito (HTTPS) y
            controles de acceso. No obstante, ningún sistema es completamente
            infalible; en caso de detectar una vulnerabilidad, agradecemos
            informarlo a la brevedad.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-semibold">7. Contacto</h2>
          <p className="text-zinc-300">
            Para consultas relacionadas con privacidad y protección de datos,
            puedes contactarnos en:
          </p>
          <ul className="space-y-2 pl-5 text-zinc-300">
            <li>Teléfono: +56 9 1234 5678</li>
            <li>WhatsApp disponible desde la página principal</li>
          </ul>
        </section>
      </div>
    </main>
  );
}
