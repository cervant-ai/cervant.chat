import React, { useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { FooterSection } from "../CervantLanding/sections/FooterSection/FooterSection";
import { Navbar } from "../../components/ui/Navbar";

export const Privacy = (): JSX.Element => {
  const navigate = useNavigate();

  // The footer link is at the bottom of the page, so start this one at the top
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const handleBenefitsClick = (e: React.MouseEvent) => {
    e.preventDefault();
    navigate("/", { state: { scrollTo: "benefits" } });
  };

  const handleIntegrationsClick = (e: React.MouseEvent) => {
    e.preventDefault();
    navigate("/", { state: { scrollTo: "integrations" } });
  };

  return (
    <div className="bg-[#F9F9F9] min-h-screen w-full flex flex-col items-center px-4">
      <header className="w-full max-w-[1279px] mt-[37px] rounded-[32px] bg-[#ffe496cc] px-8 py-8 flex flex-col items-center">
        <Navbar
          handleBenefitsClick={handleBenefitsClick}
          handleIntegrationsClick={handleIntegrationsClick}
        />
        <h1 className="text-4xl md:text-5xl text-center font-normal mt-14 md:mt-8 mb-4">
          <span className="font-bold italic">Cervant</span> - Política de privacidad
        </h1>
      </header>

      <main
        lang="es"
        className="w-full max-w-[735px] py-12 text-lg leading-relaxed text-zinc-700 [&_p]:mb-5 [&_h2]:mt-10 [&_h2]:mb-4 [&_h2]:text-2xl [&_h2]:font-semibold [&_h2]:text-zinc-900 [&_a]:underline [&_a]:text-zinc-900"
      >
        <p>Actualizada por última vez: 23/12/2026</p>
        <h2 id="definiciones">Definiciones</h2>
        <p>“Cervant” es una marca de Delfos INC En este documento, cuando se haga referencia a “Cervant” también se hace referencia a Delfos INC</p>
        <h2 id="introducción">Introducción</h2>
        <p>Para Cervant es de vital importancia la seguridad de los datos de sus usuarios. Le solicitamos que lea cuidadosamente la siguiente Política de Privacidad y Tratamiento de Datos Personales. Al ingresar como usuario de los servicios o productos que brinda Cervant por medio de sus medios digitales, usted acepta todos los términos y condiciones establecidos.</p>
        <p>Al solicitarle datos con información personal, lo hacemos asegurando que será utilizada de acuerdo con los términos de este documento, la <a href="https://www.whatsapp.com/legal/business-policy?lang=es_LA">política de mensajes de WhatsApp Business</a>, la <a href="https://www.whatsapp.com/legal/commerce-policy/?fbclid=IwAR2vx5t1ncfK-mOnEu62wdvdgZc7rOTaUrX74EtwYCosTRJ2Sqyhr2bIPSM">política de comercio de WhatsApp</a>, las <a href="https://www.whatsapp.com/legal/business-terms">condiciones de uso de WhatsApp</a>, y de conformidad con lo dispuesto en las leyes venezolanas vigentes aplicables.</p>
        <h2 id="información-recopilada">Información recopilada</h2>
        <p>Cervant recopila para su uso exclusivo, información personal de sus usuarios, la cual puede ser de carácter público o privado, según se indica a continuación:</p>
        <p>Los datos personales de carácter público son aquellos contenidos en bases de datos públicas de acceso general, según disponga la ley y de acuerdo con la finalidad para la cual estos datos fueron recabados, por ejemplo: nombre y apellido.</p>
        <p>Los datos personales de carácter privado son: los datos de acceso restringido y los datos sensibles. Los de acceso restringido son los que, aun formando parte de registros de acceso al público, no son de acceso irrestricto por ser de interés solo para su titular o para la Administración Pública, por ejemplo, su número de teléfono.</p>
        <p>Estos datos serán solicitados al usuario según el servicio o sistema al que acceda por medio de este sitio.</p>
        <h2 id="uso-de-la-información">Uso de la información</h2>
        <p>Los datos que proporcione el usuario serán utilizados con el exclusivo propósito de mantener un registro que nos permita mejorar el servicio prestado. Cervant procederá al envío de comunicaciones vía electrónica con información acerca de los servicios que brinda a aquellos usuarios que hayan consentido expresamente al mismo. La aceptación del usuario para que sus datos sean tratados y para recibir comunicaciones vía electrónica en la forma establecida en este párrafo, tiene carácter revocable. Por lo anterior, en caso de requerir un cambio en el uso de sus datos, el usuario deberá comunicarlo a Cervant, según se indica más adelante.</p>
        <h2 id="datos-de-usuario-de-google">Datos de usuario de Google</h2>
        <p>Esta sección se aplica si usted conecta su cuenta de Google Calendar con Cervant y, respecto de los datos obtenidos de Google, prevalece sobre cualquier otra disposición de esta política.</p>
        <p><strong>Datos a los que accedemos.</strong> Cervant accede al identificador, el correo electrónico y la foto de perfil de su cuenta de Google; a la lista de sus calendarios; y a los horarios ocupados del calendario que usted elija. También crea eventos en ese calendario. Cervant no lee el contenido de sus eventos existentes.</p>
        <p><strong>Uso.</strong> Usamos estos datos únicamente para identificar la cuenta conectada, permitirle elegir un calendario, consultar y ofrecer horarios disponibles, agendar citas y enviar las invitaciones correspondientes.</p>
        <p><strong>Almacenamiento y protección.</strong> Guardamos los datos de la cuenta conectada, el calendario elegido y un token de autorización, que se almacena cifrado. Las conversaciones pueden contener los horarios ofrecidos y los datos de las citas agendadas.</p>
        <p><strong>Con quién los compartimos.</strong> No vendemos estos datos ni los usamos para publicidad. Solo los compartimos con los proveedores necesarios para prestar el servicio: Google Cloud, para el alojamiento; OpenAI y Xiaomi MiMo, cuyos modelos de inteligencia artificial procesan los horarios disponibles, el identificador del calendario y los datos de la cita para responder en la conversación; y el canal de mensajería utilizado. Los horarios disponibles y los datos de la cita también se comunican a la persona que agenda.</p>
        <p><strong>Inteligencia artificial.</strong> Los datos obtenidos mediante las API de Google Workspace no se utilizan para desarrollar, mejorar ni entrenar modelos de inteligencia artificial o de aprendizaje automático no personalizados.</p>
        <p><strong>Conservación y eliminación.</strong> Conservamos el token de autorización hasta que usted elimine la conexión en Cervant. Conservamos las conversaciones hasta que usted solicite su eliminación. Puede solicitar la eliminación de sus datos mediante el <Link to="/contact">formulario de contacto</Link> y revocar el acceso de Cervant en cualquier momento desde los <a href="https://myaccount.google.com/permissions">permisos de su cuenta de Google</a>.</p>
        <p><strong>Uso limitado.</strong> El uso y la transferencia por parte de Cervant de la información recibida de las API de Google cumplen la <a href="https://developers.google.com/terms/api-services-user-data-policy">Política de Datos del Usuario de los Servicios API de Google</a>, incluidos los requisitos de Uso Limitado.</p>
        <h2 id="seguridad">Seguridad</h2>
        <p>Cervant es especialmente cuidadoso en el uso y resguardo de la información de sus usuarios, para lo cual utiliza sistemas que permiten un monitoreo constante con la finalidad de evitar accesos no autorizados.</p>
        <h2 id="derechos-de-acceso-rectificación-oposición-y-cancelación-de-los-usuarios">Derechos de acceso, rectificación, oposición y cancelación de los usuarios</h2>
        <p>El usuario podrá ejercer sus derechos de acceso, rectificación, oposición y cancelación al tratamiento de sus datos personales, para lo cual podrá dirigirse a Cervant llenando el <Link to="/contact">formulario de contacto</Link>. Responderemos a su solicitud en un plazo máximo de 10 días hábiles.</p>
        <h2 id="representación-de-otras-empresas">Representación de otras empresas</h2>
        <p>Cervant presta sus servicios a otras empresas a través de sus medios digitales. Los servicios incluyen el manejo de las bases de datos, las conexiónes a los servicios de mensajería, la gestión de los chatbots, manejo y recopilación de información para la creación de analíticas.</p>
        <h2 id="modificaciones-a-la-política-de-privacidad">Modificaciones a la Política de Privacidad</h2>
        <p>Cervant se reserva el derecho a modificar la presente política para adaptarla a futuros cambios en el ordenamiento jurídico, el contexto social y tecnológico, así como a prácticas del sector, por lo que recomendamos a nuestros usuarios hacer una revisión regular de las políticas al acceder a nuestros medios digitales.</p>
      </main>

      <FooterSection />
    </div>
  );
};
