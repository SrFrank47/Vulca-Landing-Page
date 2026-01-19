import type { Metadata } from "next";
import Link from "next/link";
import { site } from "@/config/site";

export const metadata: Metadata = {
  title: "Términos y Condiciones",
  description:
    "Condiciones de uso, cobertura y responsabilidades del servicio de vulcanización móvil.",
  alternates: { canonical: `${site.webUrl}/terminos` },
};

export default function TermsPage() {
  return (
    <main className="container-app py-12 sm:py-16">
      <div className="mx-auto max-w-3xl space-y-8">
        <header className="space-y-2">
          <p className="text-xs font-semibold uppercase tracking-wide text-amber-300">
            Legal
          </p>
          <h1 className="text-3xl sm:text-4xl font-extrabold">
            Términos y Condiciones
          </h1>
          <p className="text-sm text-zinc-400">VulcaExpress 24/7</p>
        </header>

        <p className="text-zinc-300 leading-relaxed">
          Al solicitar nuestros servicios de asistencia en ruta y vulcanización
          móvil, el cliente acepta los siguientes Términos y Condiciones.
        </p>

        <section className="space-y-3">
          <h2 className="text-xl font-semibold">1. Descripción del servicio</h2>
          <p className="text-zinc-300">
            VulcaExpress 24/7 ofrece servicios de vulcanización móvil y
            asistencia básica en ruta (como cambio de neumáticos y puente de
            batería), dentro de las zonas de cobertura publicadas en el sitio
            web.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-semibold">2. Solicitud del servicio</h2>
          <p className="text-zinc-300">
            Al solicitar un servicio, el cliente declara que la información
            entregada es veraz y suficiente para permitir la correcta atención
            (ubicación, tipo de vehículo, problema reportado).
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-semibold">
            3. Cobertura y tiempos de llegada
          </h2>
          <ul className="space-y-2 pl-5 text-zinc-300">
            <li>
              Los tiempos de llegada informados son estimados y pueden variar
              según tráfico, condiciones climáticas, disponibilidad operativa y
              seguridad del lugar.
            </li>
            <li>
              VulcaExpress 24/7 se reserva el derecho de rechazar, reprogramar o
              cancelar un servicio si el punto de atención presenta riesgos para
              el personal o el cliente.
            </li>
          </ul>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-semibold">
            4. Responsabilidades y limitaciones
          </h2>
          <ul className="space-y-2 pl-5 text-zinc-300">
            <li>
              El cliente es responsable del estado general del vehículo y de la
              información proporcionada.
            </li>
            <li>
              VulcaExpress 24/7 no se hace responsable por daños indirectos,
              lucro cesante o pérdida de ingresos.
            </li>
            <li>
              La responsabilidad directa de VulcaExpress 24/7 se limita, en
              cualquier caso, al valor del servicio efectivamente contratado y
              pagado, conforme a la normativa vigente.
            </li>
          </ul>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-semibold">
            5. Tarifas, pagos y facturación
          </h2>
          <ul className="space-y-2 pl-5 text-zinc-300">
            <li>El valor del servicio será informado antes de su ejecución.</li>
            <li>El pago se realiza según el medio acordado con el cliente.</li>
            <li>
              En caso de requerir factura, el cliente deberá proporcionar
              oportunamente sus datos tributarios.
            </li>
          </ul>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-semibold">6. Cancelaciones</h2>
          <ul className="space-y-2 pl-5 text-zinc-300">
            <li>
              El cliente puede cancelar el servicio sin costo mientras la unidad
              no haya sido despachada.
            </li>
            <li>
              Si la unidad ya fue enviada, VulcaExpress 24/7 podrá aplicar un
              cargo por concepto de traslado.
            </li>
          </ul>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-semibold">7. Datos personales</h2>
          <p className="text-zinc-300">
            El tratamiento de los datos personales se rige por lo establecido en
            nuestra Política de Privacidad, la cual forma parte integrante de
            estos Términos y Condiciones.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-semibold">8. Contacto</h2>
          <p className="text-zinc-300">
            Para consultas sobre estos términos o sobre el servicio, puedes
            comunicarte a través del número telefónico o WhatsApp indicado en el
            sitio web oficial.
          </p>
        </section>
      </div>
    </main>
  );
}
