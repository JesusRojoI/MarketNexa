import type { Localized } from "@/lib/products";

interface LegalSection {
  heading: Localized;
  paragraphs?: Localized[];
  bullets?: Localized[];
  paragraphsAfter?: Localized[];
}

export interface LegalDoc {
  slug: string;
  title: Localized;
  updated: Localized;
  sections: LegalSection[];
}

const CONTACT = "consulta@marketnexa.com.mx";
const ADDRESS =
  "Casa del Obrero Mundial 410, Narvarte Poniente, Benito Juárez, Ciudad de México, C.P. 03100";

export const legalDocs: LegalDoc[] = [
  {
    slug: "aviso-de-privacidad",
    title: { es: "Política de Privacidad", en: "Privacy Policy" },
    updated: {
      es: "Última actualización: 9 de diciembre de 2026.",
      en: "Last updated: December 9, 2026.",
    },
    sections: [
      {
        heading: { es: "1. Quién resguarda tu información", en: "1. Who safeguards your information" },
        paragraphs: [
          {
            es: "MARKETNEXA STUDIO, S.A. DE C.V. (RFC: MES240411RT1), con domicilio en " + ADDRESS + ", es la entidad responsable de tratar tus datos personales.",
            en: "MARKETNEXA STUDIO, S.A. DE C.V. (tax ID: MES240411RT1), with address at " + ADDRESS + ", is the entity responsible for processing your personal data.",
          },
          {
            es: "El presente documento funciona como nuestro aviso de privacidad integral. En él describimos qué datos podemos pedirte, con qué fines los usamos y cómo puedes hacer valer tus derechos al visitar marketnexa.com.mx, comunicarte con el estudio o contratar nuestros servicios de diseño.",
            en: "This document serves as our comprehensive privacy notice. It describes what data we may request, the purposes for which we use it, and how you can exercise your rights when visiting marketnexa.com.mx, contacting the studio, or hiring our design services.",
          },
          {
            es: "Tratamos tus datos conforme a la Ley Federal de Protección de Datos Personales en Posesión de los Particulares y a las demás normas que resulten aplicables.",
            en: "We process your data in accordance with Mexico's Federal Law on Protection of Personal Data Held by Private Parties and other applicable regulations.",
          },
          {
            es: "Para asuntos relacionados con privacidad puedes escribir a " + CONTACT + ". El área responsable dará seguimiento a tu solicitud por ese mismo canal.",
            en: "For privacy-related matters you may write to " + CONTACT + ". The responsible team will follow up on your request through the same channel.",
          },
        ],
      },
      {
        heading: { es: "2. La información que podemos recibir", en: "2. Information we may receive" },
        paragraphs: [
          {
            es: "Los datos que tratamos dependen de la forma en que interactúas con el estudio y del servicio que solicitas. No todos resultan necesarios en cada proyecto.",
            en: "The data we process depends on how you interact with the studio and the service you request. Not all of it is necessary for every project.",
          },
          {
            es: "Podemos recibir datos de identificación y contacto, como nombre, correo, teléfono y empresa o marca; datos de facturación, como razón social, RFC, régimen fiscal y domicilio fiscal; datos del proyecto, como textos, imágenes, logotipos, referencias y briefs que compartes con el estudio; y datos de uso del sitio necesarios para su operación y seguridad.",
            en: "We may receive identification and contact details such as your name, email, phone, and company or brand; billing details such as company name, tax ID, tax regime, and fiscal address; project data such as texts, images, logos, references, and briefs you share with the studio; and site usage data needed for its operation and security.",
          },
        ],
        paragraphsAfter: [
          {
            es: "Recibimos principalmente información que tú nos proporcionas mediante los canales de contacto, el proceso de contratación y el desarrollo del proyecto. También podemos recibir confirmaciones de proveedores que intervengan en la operación, en la medida necesaria para prestar el servicio.",
            en: "We mainly receive information you provide through contact channels, the contracting process, and project development. We may also receive confirmations from providers involved in operations, to the extent necessary to provide the service.",
          },
          {
            es: "No solicitamos datos personales sensibles como parte ordinaria de nuestros servicios. Evita incluir información sobre salud, creencias, opiniones políticas, origen étnico, vida sexual u otros aspectos sensibles en tus mensajes o archivos. Si un proyecto requiriera excepcionalmente su tratamiento, antes se definirán las condiciones correspondientes y se recabará el consentimiento expreso y por escrito cuando resulte exigible.",
            en: "We do not request sensitive personal data as a regular part of our services. Avoid including information about health, beliefs, political opinions, ethnic origin, sexual life, or other sensitive aspects in your messages or files. If a project exceptionally required such processing, the relevant conditions would be defined beforehand and express written consent obtained where required.",
          },
        ],
      },
      {
        heading: { es: "3. Para qué utilizamos tus datos", en: "3. How we use your data" },
        paragraphs: [
          {
            es: "Usamos la información necesaria para:",
            en: "We use the information necessary to:",
          },
        ],
        bullets: [
          { es: "Atender preguntas, solicitudes de información y propuestas de proyecto.", en: "Respond to questions, information requests, and project proposals." },
          { es: "Preparar estimaciones y delimitar el alcance de los servicios.", en: "Prepare estimates and define the scope of services." },
          { es: "Identificar a la persona contratante y mantener comunicación sobre su proyecto.", en: "Identify the contracting party and maintain communication about their project." },
          { es: "Gestionar contrataciones, pagos, comprobantes fiscales y aclaraciones.", en: "Manage orders, payments, tax receipts, and clarifications." },
          { es: "Desarrollar propuestas creativas, recibir comentarios, aplicar ajustes y entregar los materiales contratados.", en: "Develop creative proposals, receive feedback, apply adjustments, and deliver the contracted materials." },
          { es: "Dar seguimiento a solicitudes de cancelación, reembolso o atención posterior.", en: "Follow up on cancellation or refund requests and after-sales support." },
          { es: "Proteger la operación del sitio y prevenir usos indebidos.", en: "Protect site operations and prevent misuse." },
          { es: "Cumplir obligaciones legales y atender requerimientos de autoridades competentes.", en: "Comply with legal obligations and respond to requests from competent authorities." },
        ],
        paragraphsAfter: [
          {
            es: "Estas finalidades son necesarias para atender tu solicitud, desarrollar la relación de servicios o cumplir las obligaciones que correspondan. Si decides no proporcionar algún dato indispensable, te explicaremos qué parte de la atención o del servicio no podremos realizar.",
            en: "These purposes are necessary to handle your request, develop the service relationship, or comply with applicable obligations. If you choose not to provide essential data, we will explain which part of the support or service we cannot provide.",
          },
          {
            es: "El envío de publicidad, la prospección comercial o la publicación de proyectos con datos personales no se consideran necesarios para prestar nuestros servicios. Si proponemos utilizar tu información para alguno de esos fines, te lo informaremos previamente y habilitaremos el mecanismo de autorización o negativa que corresponda. Negarte no afectará la contratación ni la atención de tu proyecto.",
            en: "Advertising, commercial prospecting, or publishing projects containing personal data are not considered necessary to provide our services. If we propose using your information for any of those purposes, we will inform you beforehand and enable the corresponding authorization or refusal mechanism. Refusing will not affect contracting or service for your project.",
          },
          {
            es: "Puedes comunicar tu negativa a los usos no necesarios en " + CONTACT + ", con el asunto «Preferencias de privacidad».",
            en: "You can communicate your refusal of non-essential uses at " + CONTACT + ", with the subject “Privacy preferences”.",
          },
        ],
      },
      {
        heading: { es: "4. Tus materiales y la inteligencia artificial", en: "4. Your materials and artificial intelligence" },
        paragraphs: [
          {
            es: "Nuestro proceso creativo combina herramientas de inteligencia artificial con dirección y revisión humana. Eso no implica que todos los datos que recibimos se incorporen a esas herramientas.",
            en: "Our creative process combines artificial intelligence tools with human direction and review. That does not mean every piece of data we receive is fed into those tools.",
          },
          {
            es: "Antes de usar materiales con datos personales en una herramienta externa, evaluamos si es necesario para el proyecto y procuramos emplear versiones anonimizadas o limitadas a lo indispensable.",
            en: "Before using materials containing personal data in an external tool, we assess whether it is necessary for the project and try to use anonymized versions limited to what is essential.",
          },
          {
            es: "Cuando una herramienta de inteligencia artificial intervenga en el tratamiento, su uso se ajustará a los fines informados, a las condiciones del proveedor y a las obligaciones de privacidad y confidencialidad aplicables.",
            en: "When an AI tool is involved in processing, its use will follow the purposes disclosed, the provider's terms, and applicable privacy and confidentiality obligations.",
          },
          {
            es: "Contratar un servicio no autoriza, por sí solo, a usar tus datos personales para entrenar modelos generales ni a que terceros los aprovechen con fines propios. Cualquier tratamiento adicional requerirá el fundamento legal y, en su caso, el consentimiento exigible.",
            en: "Hiring a service does not by itself authorize the use of your personal data to train general models or allow third parties to use it for their own purposes. Any additional processing will require a legal basis and, where applicable, the required consent.",
          },
          {
            es: "Si incluyes datos de otras personas en los materiales del proyecto, debes contar con las autorizaciones o la base jurídica que permita su entrega y uso para el servicio solicitado. Esa condición no sustituye las obligaciones que nos correspondan sobre dicha información.",
            en: "If you include other people's data in project materials, you must have the authorizations or legal basis that permits its delivery and use for the requested service. This condition does not replace our own obligations regarding that information.",
          },
        ],
      },
      {
        heading: { es: "5. Quién puede intervenir en el tratamiento", en: "5. Who may participate in processing" },
        paragraphs: [
          {
            es: "Para operar el sitio y prestar los servicios podemos apoyarnos en proveedores de infraestructura tecnológica, almacenamiento, comunicación, gestión de proyectos, procesamiento de pagos y herramientas creativas, según lo requiera cada contratación.",
            en: "To operate the site and provide services, we may rely on providers of technology infrastructure, storage, communications, project management, payment processing, and creative tools, as each engagement requires.",
          },
          {
            es: "Cuando estos proveedores traten datos exclusivamente por nuestra cuenta y siguiendo nuestras instrucciones, actuarán como encargados y deberán sujetarse a condiciones de confidencialidad, seguridad y tratamiento. Su participación puede implicar infraestructura ubicada en México o en el extranjero.",
            en: "When these providers process data solely on our behalf and following our instructions, they act as processors and must comply with confidentiality, security, and processing terms. Their participation may involve infrastructure located in Mexico or abroad.",
          },
          {
            es: "Si un proveedor determina sus propias finalidades de tratamiento, su intervención se evaluará conforme a las reglas de transferencia y, en su caso, a su propio aviso de privacidad. No consideramos encargados a todos los proveedores por el simple hecho de prestar un servicio tecnológico.",
            en: "If a provider determines its own processing purposes, its participation will be assessed under transfer rules and, where applicable, its own privacy notice. We do not treat every provider as a processor merely because it supplies a technology service.",
          },
          {
            es: "Las transferencias nacionales o internacionales que requieran tu consentimiento se informarán antes de realizarse, indicando destinatario o categoría, finalidad y mecanismo para manifestar tu decisión. También podremos comunicar datos cuando la ley lo permita o una autoridad competente lo requiera, dentro de los límites aplicables.",
            en: "National or international transfers requiring your consent will be disclosed beforehand, indicating the recipient or category, purpose, and the mechanism to express your decision. We may also disclose data when the law permits or a competent authority requires it, within applicable limits.",
          },
        ],
      },
      {
        heading: { es: "6. Cómo protegemos y conservamos la información", en: "6. How we protect and retain information" },
        paragraphs: [
          {
            es: "Aplicamos medidas de seguridad administrativas, técnicas y físicas acordes con la naturaleza de los datos y los riesgos de su tratamiento. El acceso se limita a quienes necesitan la información para cumplir sus funciones y están sujetos a deberes de confidencialidad.",
            en: "We apply administrative, technical, and physical security measures appropriate to the nature of the data and the risks of processing. Access is limited to those who need the information to perform their duties and are bound by confidentiality obligations.",
          },
          {
            es: "Conservamos los datos durante el tiempo necesario para atender la solicitud o el proyecto y, después, durante los plazos aplicables para cumplir obligaciones fiscales, comerciales o de otra naturaleza, así como para atender responsabilidades derivadas de la relación.",
            en: "We retain data for the time needed to handle the request or project and, afterward, for the periods applicable to comply with tax, commercial, or other obligations, and to address liabilities arising from the relationship.",
          },
          {
            es: "Conservar un documento por una obligación legal no autoriza a utilizarlo para fines distintos de los que justifican mantenerlo.",
            en: "Retaining a document due to a legal obligation does not authorize its use for purposes other than those justifying its retention.",
          },
          {
            es: "Cuando corresponda, los datos se bloquean y después se suprimen de forma segura conforme a la legislación aplicable. Si detectamos una vulneración de seguridad que afecte de forma significativa tus derechos patrimoniales o morales, te informaremos de inmediato para que puedas tomar las medidas de protección pertinentes.",
            en: "Where appropriate, data is blocked and then securely deleted in accordance with applicable law. If we detect a security breach that significantly affects your financial or moral rights, we will notify you immediately so you can take appropriate protective measures.",
          },
        ],
      },
      {
        heading: { es: "7. Cookies y otras tecnologías del sitio", en: "7. Cookies and other site technologies" },
        paragraphs: [
          {
            es: "El uso de cookies u otras tecnologías corresponde a las funciones efectivamente habilitadas en marketnexa.com.mx.",
            en: "The use of cookies or other technologies corresponds to the functions actually enabled on marketnexa.com.mx.",
          },
          {
            es: "Cuando se utilicen tecnologías necesarias para funciones que solicitas, como conservar los servicios seleccionados en el carrito o facilitar el proceso de contratación, su alcance se limitará a esas funciones.",
            en: "When technologies necessary for functions you request are used, such as keeping selected services in the cart or enabling checkout, their scope will be limited to those functions.",
          },
          {
            es: "Antes de usar tecnologías adicionales que recaben datos personales para medición, personalización o publicidad, informaremos sus características, los datos que obtienen, sus finalidades y las opciones para administrarlas. Cuando corresponda, solicitaremos tu consentimiento antes de activarlas.",
            en: "Before using additional technologies that collect personal data for measurement, personalization, or advertising, we will disclose their features, the data they collect, their purposes, and the options to manage them. Where applicable, we will ask for your consent before activating them.",
          },
          {
            es: "Puedes revisar las opciones de tu navegador para bloquear o eliminar cookies. Algunas funciones del sitio podrían dejar de estar disponibles si impides el uso de las tecnologías necesarias para su operación.",
            en: "You can check your browser options to block or delete cookies. Some site functions may become unavailable if you prevent the use of technologies necessary for its operation.",
          },
          {
            es: "Para conocer las tecnologías activas y la forma de deshabilitarlas, escribe a " + CONTACT + " con el asunto «Tecnologías del sitio».",
            en: "To learn about active technologies and how to disable them, write to " + CONTACT + " with the subject “Site technologies”.",
          },
        ],
      },
      {
        heading: { es: "8. Los derechos que tienes sobre tus datos", en: "8. Your rights over your data" },
        paragraphs: [
          {
            es: "Puedes ejercer tus derechos de acceso, rectificación, cancelación y oposición, conocidos como derechos ARCO: acceder a los datos que tenemos y a las condiciones de su tratamiento; rectificar información inexacta o incompleta; solicitar la supresión de datos que no sean necesarios para fines legales o contractuales; y oponerte al tratamiento para fines específicos.",
            en: "You can exercise your rights of access, rectification, cancellation, and opposition, known as ARCO rights: learn what data we hold and the conditions of its processing; correct inaccurate or incomplete information; request deletion of data not required for legal or contractual purposes; and object to processing for specific purposes.",
          },
        ],
        paragraphsAfter: [
          {
            es: "También puedes solicitar la limitación del uso o divulgación de tu información y revocar el consentimiento que hayas otorgado. La revocación no tiene efectos retroactivos y no impide los tratamientos que deban continuar por una obligación legal o por otro supuesto permitido por la ley.",
            en: "You may also request limitation of the use or disclosure of your information and revoke consent you have given. Revocation is not retroactive and does not prevent processing that must continue due to a legal obligation or another legally permitted basis.",
          },
        ],
      },
      {
        heading: { es: "9. Cómo presentar una solicitud de privacidad", en: "9. How to submit a privacy request" },
        paragraphs: [
          {
            es: "Envía tu solicitud a " + CONTACT + " con el asunto «Solicitud de privacidad MNX» e incluye tu nombre completo y un medio para comunicarte contigo, el derecho que deseas ejercer y una descripción clara de tu petición, los documentos que acrediten tu identidad o representación legal y cualquier elemento que facilite localizar la información correspondiente.",
            en: "Send your request to " + CONTACT + " with the subject “MNX Privacy Request” and include your full name and a way to contact you, the right you wish to exercise and a clear description of your request, documents proving your identity or legal representation, and any element that helps locate the relevant information.",
          },
        ],
        paragraphsAfter: [
          {
            es: "Si solicitas una rectificación, indica qué información debe corregirse y acompaña los documentos que sustenten el cambio.",
            en: "If you request rectification, state what information should be corrected and include documents supporting the change.",
          },
          {
            es: "Solicitaremos únicamente la información necesaria para verificar tu identidad y atender el trámite. Si hace falta algún elemento, te lo comunicaremos conforme al procedimiento legal aplicable.",
            en: "We will request only the information needed to verify your identity and handle the request. If an item is missing, we will notify you under the applicable legal procedure.",
          },
          {
            es: "Te informaremos la determinación adoptada en un plazo máximo de veinte días hábiles contados desde la recepción de la solicitud correspondiente. Si resulta procedente, la haremos efectiva dentro de los quince días hábiles siguientes a la comunicación de la respuesta. Estos plazos podrán ampliarse una sola vez por un periodo igual cuando las circunstancias lo justifiquen, conforme a la ley.",
            en: "We will inform you of the decision within a maximum of twenty business days from receipt of the request. If granted, it will be made effective within the following fifteen business days after the response is communicated. These periods may be extended once for an equal period when circumstances justify it, in accordance with the law.",
          },
          {
            es: "El ejercicio de los derechos ARCO es gratuito, sin perjuicio de los costos de reproducción, certificación o envío que legalmente procedan. El acceso podrá facilitarse mediante consulta o entrega de una copia electrónica, previa acreditación de identidad.",
            en: "Exercising ARCO rights is free of charge, without prejudice to legally applicable reproduction, certification, or shipping costs. Access may be provided through consultation or delivery of an electronic copy after identity verification.",
          },
          {
            es: "Las solicitudes de revocación o limitación se atenderán por este mismo canal, conforme a la naturaleza de la petición y a las disposiciones aplicables. Si alguna solicitud no procede total o parcialmente, te explicaremos el motivo.",
            en: "Revocation or limitation requests will be handled through this same channel, according to the nature of the request and applicable provisions. If a request is denied in whole or in part, we will explain why.",
          },
          {
            es: "Si consideras que el tratamiento de tus datos o la atención de tu solicitud no se ajustan a la ley, puedes acudir ante la autoridad competente en materia de protección de datos personales.",
            en: "If you believe the processing of your data or our handling of your request does not comply with the law, you may go to the competent personal data protection authority.",
          },
        ],
      },
      {
        heading: { es: "10. Información de personas menores de edad", en: "10. Information about minors" },
        paragraphs: [
          {
            es: "No solicitamos datos de personas menores de edad como parte ordinaria del proceso de contratación.",
            en: "We do not request data from minors as a regular part of the contracting process.",
          },
          {
            es: "Si los materiales de un proyecto incluyen información de menores de edad, su tratamiento requerirá las autorizaciones y medidas de protección correspondientes. Evita compartirla antes de que se hayan definido esas condiciones.",
            en: "If project materials include information about minors, their processing will require the corresponding authorizations and protective measures. Avoid sharing it before those conditions are defined.",
          },
          {
            es: "Cuando detectemos información de menores recibida sin una base jurídica suficiente, adoptaremos las medidas necesarias para detener su uso y, cuando proceda, suprimirla.",
            en: "If we detect information about minors received without sufficient legal basis, we will take the necessary steps to stop its use and, where appropriate, delete it.",
          },
        ],
      },
      {
        heading: { es: "11. Tus decisiones y el consentimiento", en: "11. Your choices and consent" },
        paragraphs: [
          {
            es: "Esta política estará disponible para consulta antes de recabar tus datos por los medios correspondientes.",
            en: "This policy will be available for review before we collect your data through the relevant channels.",
          },
          {
            es: "Cuando el tratamiento requiera tu consentimiento, lo obtendremos en la forma exigida por la ley. En particular, los datos financieros o patrimoniales requieren consentimiento expreso, salvo excepciones legales, y los datos sensibles requieren consentimiento expreso y por escrito, salvo los supuestos permitidos por la normativa.",
            en: "When processing requires your consent, we will obtain it in the manner required by law. Financial or asset data requires express consent, subject to legal exceptions, and sensitive data requires express written consent, except in cases permitted by regulation.",
          },
          {
            es: "Consultar esta política no constituye una autorización general para cualquier uso de tu información ni sustituye los consentimientos específicos que deban recabarse.",
            en: "Reviewing this policy does not constitute general authorization for any use of your information, nor does it replace the specific consents that must be obtained.",
          },
        ],
      },
      {
        heading: { es: "12. Actualizaciones de esta política", en: "12. Updates to this policy" },
        paragraphs: [
          {
            es: "Publicaremos cualquier modificación en marketnexa.com.mx, dentro de la sección legal, e indicaremos la fecha de actualización.",
            en: "We will publish any changes on marketnexa.com.mx, within the legal section, and indicate the update date.",
          },
          {
            es: "Si una modificación incorpora finalidades que requieran un nuevo consentimiento o cambia las condiciones de tratamiento de forma que exija comunicación adicional, te informaremos antes de aplicar esos cambios y recabaremos la autorización correspondiente.",
            en: "If a change introduces purposes requiring new consent or alters processing conditions in a way that requires additional notice, we will inform you before applying those changes and obtain the corresponding authorization.",
          },
          {
            es: "Esta política se interpreta conforme a la legislación mexicana aplicable al responsable, sin excluir las disposiciones obligatorias que pudieran resultar aplicables por las circunstancias del tratamiento.",
            en: "This policy is interpreted under the Mexican law applicable to the controller, without excluding mandatory provisions that may apply due to the circumstances of processing.",
          },
        ],
      },
    ],
  },
  {
    slug: "terminos-y-condiciones",
    title: { es: "Términos y Condiciones", en: "Terms and Conditions" },
    updated: {
      es: "Última actualización: 9 de diciembre de 2026.",
      en: "Last updated: December 9, 2026.",
    },
    sections: [
      {
        heading: { es: "1. El estudio detrás de tu proyecto", en: "1. The studio behind your project" },
        paragraphs: [
          {
            es: "MARKETNEXA STUDIO, S.A. DE C.V. (RFC: MES240411RT1), con domicilio en " + ADDRESS + ", es responsable de ofrecer y prestar los servicios disponibles en marketnexa.com.mx.",
            en: "MARKETNEXA STUDIO, S.A. DE C.V. (tax ID: MES240411RT1), with address at " + ADDRESS + ", is responsible for offering and providing the services available on marketnexa.com.mx.",
          },
          {
            es: "En este documento, «el estudio» y «nosotros» se refieren a MARKETNEXA STUDIO, S.A. DE C.V. Con «tú» nos referimos a la persona que solicita o contrata nuestros servicios, por cuenta propia o en representación de una organización.",
            en: "In this document, “the studio” and “we” refer to MARKETNEXA STUDIO, S.A. DE C.V. “You” refers to the person requesting or hiring our services, on their own behalf or on behalf of an organization.",
          },
          {
            es: "Puedes comunicarte con nosotros en " + CONTACT + ".",
            en: "You can contact us at " + CONTACT + ".",
          },
          {
            es: "Estas condiciones generales de contratación se complementan con la descripción del servicio elegido, la propuesta particular que aceptes y nuestra Política de Cancelaciones y Reembolsos. La Política de Privacidad explica, por separado, cómo tratamos tus datos personales.",
            en: "These general contracting terms are supplemented by the description of the selected service, the specific proposal you accept, and our Cancellation and Refund Policy. The Privacy Policy separately explains how we process your personal data.",
          },
          {
            es: "Ninguna de estas disposiciones limita los derechos irrenunciables que te reconozca la legislación aplicable.",
            en: "None of these provisions limits the non-waivable rights granted to you by applicable law.",
          },
        ],
      },
      {
        heading: { es: "2. Qué hacemos y qué estás contratando", en: "2. What we do and what you are hiring" },
        paragraphs: [
          {
            es: "Somos un estudio de diseño que combina herramientas de inteligencia artificial con dirección creativa humana para desarrollar materiales visuales, contenidos editoriales y recursos de identidad y comunicación de marca.",
            en: "We are a design studio that combines artificial intelligence tools with human creative direction to develop visual materials, editorial content, and brand identity and communication resources.",
          },
          {
            es: "Puedes contratar servicios del catálogo, integrar varios servicios mediante las funciones disponibles en el sitio o solicitar una propuesta a la medida.",
            en: "You can hire services from the catalog, combine several services using the site's available features, or request a tailored proposal.",
          },
          {
            es: "Cada contratación comprende los entregables, cantidades, formatos, actividades y demás características informadas en la descripción del servicio o en la propuesta aceptada. Las imágenes y los proyectos del portafolio muestran referencias de nuestro trabajo; no sustituyen las especificaciones de tu contratación ni implican que recibirás una reproducción de esas piezas.",
            en: "Each engagement includes the deliverables, quantities, formats, activities, and other features stated in the service description or the accepted proposal. Portfolio images and projects show references of our work; they do not replace the specifications of your engagement or imply that you will receive a reproduction of those pieces.",
          },
          {
            es: "Cuando el alcance no lo incluya expresamente, la preparación de archivos para impresión no comprende su impresión física, producción, distribución o envío. Del mismo modo, el diseño de materiales publicitarios no incluye su publicación, la administración de campañas ni la inversión en medios.",
            en: "Unless expressly included in the scope, preparing print-ready files does not include physical printing, production, distribution, or shipping. Likewise, designing advertising materials does not include publishing them, managing campaigns, or media investment.",
          },
          {
            es: "Respetaremos las características y condiciones con las que se haya ofrecido y contratado el servicio, conforme al artículo 7 de la Ley Federal de Protección al Consumidor.",
            en: "We will honor the features and conditions under which the service was offered and contracted, in accordance with Article 7 of Mexico's Federal Consumer Protection Law.",
          },
        ],
      },
      {
        heading: { es: "3. Lo que debes conocer antes de confirmar", en: "3. What you should know before confirming" },
        paragraphs: [
          {
            es: "Antes de contratar, tendrás a tu disposición la información necesaria para identificar:",
            en: "Before hiring, you will have the information needed to identify:",
          },
        ],
        bullets: [
          { es: "El servicio y su alcance.", en: "The service and its scope." },
          { es: "Los entregables y sus formatos.", en: "The deliverables and their formats." },
          { es: "El precio total y la forma de pago.", en: "The total price and payment method." },
          { es: "Los plazos o el calendario de ejecución.", en: "The deadlines or delivery schedule." },
          { es: "Los materiales y las aprobaciones que necesitamos de tu parte.", en: "The materials and approvals we need from you." },
          { es: "Los ajustes incluidos y las condiciones para solicitar cambios.", en: "The included revisions and the conditions for requesting changes." },
          { es: "Las condiciones de cancelación y reembolso.", en: "The cancellation and refund conditions." },
        ],
        paragraphsAfter: [
          {
            es: "Si alguna característica indispensable no aparece en el catálogo, deberá aclararse y quedar documentada antes de confirmar la contratación. Las condiciones particulares no podrán reducir las características ya ofrecidas, salvo que aceptes expresamente una modificación válida conforme a la ley.",
            en: "If an essential feature does not appear in the catalog, it must be clarified and documented before confirming the engagement. Specific terms may not reduce features already offered, unless you expressly accept a modification valid under the law.",
          },
          {
            es: "Para contratar por cuenta propia debes tener capacidad legal. Si actúas en nombre de una empresa u otra persona, debes contar con facultades suficientes para hacerlo.",
            en: "To contract on your own behalf you must have legal capacity. If you act on behalf of a company or another person, you must have sufficient authority to do so.",
          },
        ],
      },
      {
        heading: { es: "4. Cómo se confirma la contratación", en: "4. How the engagement is confirmed" },
        paragraphs: [
          {
            es: "Seleccionar servicios, utilizar el constructor de proyectos o añadir elementos al carrito permite preparar tu solicitud. Esas acciones, por sí solas, no constituyen una autorización de cobro.",
            en: "Selecting services, using the project builder, or adding items to the cart prepares your request. Those actions alone do not constitute authorization for a charge.",
          },
          {
            es: "La contratación se formaliza cuando manifiestas tu aceptación mediante el mecanismo habilitado y se cumplen las condiciones de pago previamente informadas. En proyectos a la medida se atenderá a la propuesta aceptada y a las condiciones expresamente acordadas.",
            en: "The engagement is formalized when you express acceptance through the enabled mechanism and the previously disclosed payment conditions are met. For tailored projects, the accepted proposal and expressly agreed terms will govern.",
          },
          {
            es: "Te proporcionaremos una confirmación o constancia de la operación con información suficiente para identificar lo contratado y el importe correspondiente. Si adviertes una diferencia, puedes comunicarte con nosotros para aclararla.",
            en: "We will provide a confirmation or record of the transaction with enough information to identify what was contracted and the corresponding amount. If you notice a discrepancy, you can contact us to clarify it.",
          },
          {
            es: "Las aceptaciones, propuestas y comunicaciones intercambiadas por medios electrónicos podrán documentar los acuerdos y valorarse conforme a la legislación aplicable. Nuestros registros no se considerarán prueba única ni impedirán que presentes otros elementos para aclarar una operación.",
            en: "Acceptances, proposals, and communications exchanged electronically may document agreements and be assessed under applicable law. Our records will not be considered the sole evidence, nor will they prevent you from presenting other elements to clarify a transaction.",
          },
          {
            es: "No modificaremos unilateralmente un servicio ya contratado ni condicionaremos su cumplimiento a la aceptación de cargos adicionales no autorizados.",
            en: "We will not unilaterally modify a service already contracted, nor condition its performance on acceptance of unauthorized additional charges.",
          },
        ],
      },
      {
        heading: { es: "5. Precios claros y pagos autorizados", en: "5. Clear prices and authorized payments" },
        paragraphs: [
          {
            es: "Los precios se expresan en pesos mexicanos, salvo que se informe expresamente otra moneda.",
            en: "Prices are stated in Mexican pesos, unless another currency is expressly disclosed.",
          },
          {
            es: "El monto total a pagar se mostrará de forma notoria y visible e incluirá el IVA y cualquier otro cargo obligatorio aplicable. Podemos desglosar subtotal e impuestos para facilitar su consulta, sin sustituir la presentación del precio total ni agregar cargos inesperados al concluir la compra, conforme a los artículos 7 Bis y 76 Bis de la Ley Federal de Protección al Consumidor.",
            en: "The total amount payable will be shown clearly and visibly and will include VAT and any other applicable mandatory charges. We may break down subtotal and taxes for clarity, without replacing the total price display or adding unexpected charges at checkout, in accordance with Articles 7 Bis and 76 Bis of the Federal Consumer Protection Law.",
          },
          {
            es: "Las estimaciones del constructor de proyectos corresponden a los servicios y opciones seleccionados. Cualquier actividad adicional deberá explicarse y contar con tu autorización antes de generar un cobro.",
            en: "Project builder estimates correspond to the selected services and options. Any additional work must be explained and authorized by you before generating a charge.",
          },
          {
            es: "El pago de nuestros servicios se realiza exclusivamente mediante tarjeta de crédito o débito, a través del mecanismo habilitado en marketnexa.com.mx. El cargo deberá corresponder al importe total informado y autorizado al confirmar la contratación. No aceptamos otros medios de pago.",
            en: "Payment for our services is made exclusively by credit or debit card through the mechanism enabled on marketnexa.com.mx. The charge must correspond to the total amount disclosed and authorized when confirming the engagement. We do not accept other payment methods.",
          },
          {
            es: "Si necesitas factura, puedes solicitarla a través de " + CONTACT + ", proporcionando los datos fiscales necesarios. Su emisión y cualquier corrección se realizarán conforme a las disposiciones fiscales aplicables.",
            en: "If you need an invoice, you can request it through " + CONTACT + " by providing the necessary tax information. Its issuance and any correction will follow applicable tax rules.",
          },
        ],
      },
      {
        heading: { es: "6. Cómo comienza y avanza tu proyecto", en: "6. How your project begins and progresses" },
        paragraphs: [
          {
            es: "El desarrollo del proyecto requiere coordinación entre tú y el estudio. Te indicaremos qué información, materiales o decisiones necesitamos para comenzar y continuar con el trabajo.",
            en: "Project development requires coordination between you and the studio. We will tell you what information, materials, or decisions we need to start and continue the work.",
          },
          {
            es: "Según el servicio, podremos solicitar referencias visuales, información de la marca, textos, logotipos, imágenes, objetivos de comunicación o características del público al que te diriges.",
            en: "Depending on the service, we may request visual references, brand information, texts, logos, images, communication goals, or characteristics of your target audience.",
          },
          {
            es: "Te corresponde entregar información suficiente y revisar que las instrucciones y los materiales proporcionados sean correctos. A nosotros nos corresponde utilizarlos conforme al alcance contratado, comunicar dudas relevantes y desarrollar el servicio con la diligencia profesional correspondiente.",
            en: "You are responsible for providing sufficient information and reviewing that the instructions and materials you provide are correct. We are responsible for using them within the contracted scope, communicating relevant questions, and performing the service with due professional care.",
          },
          {
            es: "Los plazos se contarán conforme a las condiciones informadas y aceptadas. Si su inicio depende de un pago, de la entrega de materiales o de una aprobación, esa condición deberá quedar clara desde la contratación.",
            en: "Deadlines will run according to the conditions disclosed and accepted. If their start depends on payment, delivery of materials, or approval, that condition must be clear from the time of contracting.",
          },
          {
            es: "Si falta información indispensable, te lo comunicaremos y explicaremos su efecto en el calendario. Una pausa por esta causa no implica la pérdida automática de tu pago ni nos permite cerrar el proyecto sin aviso.",
            en: "If essential information is missing, we will inform you and explain its effect on the schedule. A pause for this reason does not automatically forfeit your payment, nor does it allow us to close the project without notice.",
          },
        ],
      },
      {
        heading: { es: "7. Propuestas, comentarios y cambios de alcance", en: "7. Proposals, feedback, and scope changes" },
        paragraphs: [
          {
            es: "Las propuestas se desarrollan a partir del servicio contratado y de las instrucciones acordadas.",
            en: "Proposals are developed from the contracted service and the agreed instructions.",
          },
          {
            es: "Podrás solicitar los ajustes incluidos en tu contratación. Para facilitar el proceso, te pediremos comentarios claros y, cuando sea posible, concentrados en una misma comunicación.",
            en: "You may request the revisions included in your engagement. To ease the process, we will ask for clear feedback, concentrated in a single communication when possible.",
          },
          {
            es: "Corregir una entrega que no cumple lo acordado no se considerará, por sí mismo, un servicio adicional ni consumirá los ajustes destinados a cambios de preferencia.",
            en: "Correcting a delivery that does not meet the agreement will not by itself be considered additional work or consume revisions intended for preference changes.",
          },
          {
            es: "Si solicitas nuevas piezas, formatos, contenidos o una dirección creativa distinta que exceda el alcance original, te explicaremos qué cambia, si existe un costo adicional y cómo se modifica el calendario. No realizaremos cobros por ampliaciones sin tu autorización.",
            en: "If you request new pieces, formats, content, or a different creative direction beyond the original scope, we will explain what changes, whether there is an additional cost, and how the schedule is affected. We will not charge for expansions without your authorization.",
          },
          {
            es: "Tu aprobación de una etapa permite avanzar conforme a lo acordado, pero no implica una renuncia a reclamar incumplimientos o defectos que legalmente procedan. La falta de respuesta no se interpretará automáticamente como aceptación definitiva ni como abandono del proyecto.",
            en: "Your approval of a stage allows progress as agreed, but does not waive claims for breaches or defects legally available to you. Lack of response will not automatically be interpreted as final acceptance or project abandonment.",
          },
        ],
      },
      {
        heading: { es: "8. Inteligencia artificial con dirección humana", en: "8. Artificial intelligence with human direction" },
        paragraphs: [
          {
            es: "La inteligencia artificial forma parte de nuestras herramientas de producción. Su intervención se acompaña de selección, revisión y refinamiento humano, de acuerdo con la naturaleza del servicio.",
            en: "Artificial intelligence is part of our production tools. Its involvement is accompanied by human selection, review, and refinement, according to the nature of the service.",
          },
          {
            es: "Revisaremos los materiales antes de entregarlos y atenderemos las inconsistencias que impidan cumplir las características contratadas. El uso de herramientas automatizadas no elimina nuestra responsabilidad por el servicio ofrecido.",
            en: "We will review materials before delivery and address inconsistencies that prevent meeting the contracted features. The use of automated tools does not eliminate our responsibility for the service offered.",
          },
          {
            es: "Cuando el proyecto incluya investigación o redacción, el nivel de desarrollo y verificación deberá corresponder al alcance contratado. Si el contenido requiere validación especializada, por ejemplo jurídica, médica, financiera o técnica, esa necesidad deberá definirse antes de su publicación.",
            en: "When the project includes research or writing, the level of development and verification must correspond to the contracted scope. If content requires specialized validation, such as legal, medical, financial, or technical review, that need must be defined before publication.",
          },
          {
            es: "No prometemos resultados comerciales específicos, como un número determinado de ventas, registros, interacciones o posicionamiento, salvo que exista un compromiso expreso y verificable. Esto no limita nuestra obligación de entregar el trabajo con las características y la calidad acordadas.",
            en: "We do not promise specific commercial results, such as a given number of sales, sign-ups, interactions, or positioning, unless there is an express and verifiable commitment. This does not limit our obligation to deliver the work with the agreed features and quality.",
          },
          {
            es: "El uso de materiales que contengan datos personales se sujetará también a nuestra Política de Privacidad.",
            en: "The use of materials containing personal data will also be subject to our Privacy Policy.",
          },
        ],
      },
      {
        heading: { es: "9. Entregas y revisión de archivos", en: "9. Deliveries and file review" },
        paragraphs: [
          {
            es: "La entrega se realizará por los medios digitales acordados y dentro de los plazos informados para el proyecto.",
            en: "Delivery will be made through the agreed digital channels and within the deadlines disclosed for the project.",
          },
          {
            es: "Los formatos y archivos incluidos serán los señalados en la descripción del servicio o en la propuesta aceptada. Los archivos editables, archivos fuente y recursos de trabajo se entregarán cuando formen parte del alcance contratado.",
            en: "The formats and files included will be those stated in the service description or accepted proposal. Editable files, source files, and working resources will be delivered when they are part of the contracted scope.",
          },
          {
            es: "Si utilizamos un enlace con disponibilidad limitada para la descarga, te informaremos su vigencia y las condiciones para obtener los archivos.",
            en: "If we use a link with limited availability for download, we will inform you of its validity and the conditions for obtaining the files.",
          },
          {
            es: "Antes de publicar, imprimir o distribuir los materiales, te pedimos revisar nombres, cifras, datos de contacto, textos y demás información vinculada con tu negocio. Esta revisión permite detectar correcciones a tiempo, pero no traslada a tu cargo los errores atribuibles al estudio.",
            en: "Before publishing, printing, or distributing materials, we ask you to review names, figures, contact details, texts, and other information related to your business. This review helps detect corrections in time, but does not shift errors attributable to the studio onto you.",
          },
          {
            es: "Si un archivo no abre, está incompleto o no corresponde a lo contratado, comunícalo a " + CONTACT + " para que revisemos la situación y adoptemos la solución correspondiente.",
            en: "If a file does not open, is incomplete, or does not match what was contracted, notify " + CONTACT + " so we can review the situation and adopt the appropriate solution.",
          },
          {
            es: "Las variaciones normales entre pantallas, perfiles de color, materiales y procesos de impresión se evaluarán conforme a las especificaciones acordadas; no se utilizarán como una exclusión general de responsabilidad.",
            en: "Normal variations between screens, color profiles, materials, and printing processes will be assessed under the agreed specifications; they will not be used as a general exclusion of liability.",
          },
        ],
      },
      {
        heading: { es: "10. Derechos sobre los materiales", en: "10. Rights over materials" },
        paragraphs: [
          {
            es: "Los derechos sobre los entregables se determinarán conforme a la legislación aplicable, a la naturaleza de cada elemento y a las condiciones particulares del proyecto.",
            en: "Rights over deliverables will be determined under applicable law, the nature of each element, and the specific terms of the project.",
          },
          {
            es: "Cuando se trate de obras realizadas por encargo, se aplicarán las reglas correspondientes de la Ley Federal del Derecho de Autor. Cualquier pacto distinto, licencia o transmisión de derechos deberá documentarse con el alcance y las formalidades exigibles. Los derechos morales que legalmente correspondan a las personas autoras se respetarán en todo momento.",
            en: "For commissioned works, the relevant rules of the Federal Copyright Law will apply. Any different agreement, license, or transfer of rights must be documented with the required scope and formalities. The moral rights legally belonging to authors will be respected at all times.",
          },
          {
            es: "Los recursos preexistentes o de terceros, como tipografías, fotografías, plantillas o componentes gráficos, podrán estar sujetos a licencias propias. Antes de incorporar elementos que impliquen restricciones relevantes, pagos adicionales o licencias a tu cargo, te informaremos para que puedas decidir.",
            en: "Pre-existing or third-party resources, such as fonts, photographs, templates, or graphic components, may be subject to their own licenses. Before incorporating elements involving relevant restrictions, additional payments, or licenses at your expense, we will inform you so you can decide.",
          },
          {
            es: "No se entenderán incluidos elementos que no podamos transmitir legalmente. Tampoco ofreceremos exclusividad sobre recursos que, por su naturaleza o licencia, sean de uso no exclusivo.",
            en: "Elements we cannot legally transfer are not included. Nor will we offer exclusivity over resources that, by nature or license, are non-exclusive.",
          },
          {
            es: "En los materiales producidos con inteligencia artificial, la posibilidad de obtener protección, exclusividad o registro dependerá de la intervención humana, del recurso utilizado y de las reglas aplicables. No garantizamos que un resultado generado automáticamente sea registrable ni que puedan otorgarse derechos exclusivos sobre todos sus componentes; la legislación autoral reconoce como autor a la persona física que crea una obra. Lo anterior no reduce ningún compromiso expreso de exclusividad ni nos libera de respetar los derechos de terceros.",
            en: "For materials produced with artificial intelligence, the possibility of obtaining protection, exclusivity, or registration depends on human involvement, the tool used, and applicable rules. We do not guarantee that an automatically generated result is registrable or that exclusive rights can be granted over all its components; copyright law recognizes the natural person who creates a work as author. This does not reduce any express exclusivity commitment or release us from respecting third-party rights.",
          },
          {
            es: "El diseño de una identidad no incluye por sí mismo búsquedas de disponibilidad, dictámenes jurídicos o trámites de registro de marca. Si requieres esas gestiones, deberán contratarse expresamente con el alcance correspondiente.",
            en: "Designing an identity does not by itself include availability searches, legal opinions, or trademark registration procedures. If you need those services, they must be expressly contracted with the corresponding scope.",
          },
        ],
      },
      {
        heading: { es: "11. Lo que compartes con el estudio", en: "11. What you share with the studio" },
        paragraphs: [
          {
            es: "Al entregarnos textos, fotografías, marcas, imágenes u otros contenidos, debes contar con los derechos, permisos o autorizaciones necesarios para utilizarlos en el proyecto.",
            en: "When providing texts, photographs, trademarks, images, or other content, you must hold the rights, permissions, or authorizations necessary to use them in the project.",
          },
          {
            es: "Nos autorizas a realizar únicamente los usos necesarios para prestar el servicio, sujetos a las condiciones de confidencialidad, privacidad y propiedad intelectual aplicables. Esta autorización no permite vender tus materiales ni utilizarlos en proyectos ajenos.",
            en: "You authorize us to make only the uses necessary to provide the service, subject to applicable confidentiality, privacy, and intellectual property terms. This authorization does not permit selling your materials or using them in unrelated projects.",
          },
          {
            es: "No incorporaremos materiales identificables de tu proyecto a nuestro portafolio, publicidad o casos de estudio sin la autorización correspondiente.",
            en: "We will not include identifiable materials from your project in our portfolio, advertising, or case studies without the corresponding authorization.",
          },
          {
            es: "Podremos solicitar aclaraciones o detener el uso de un material cuando existan motivos razonables para considerar que vulnera derechos o que su utilización es ilícita. Te comunicaremos la situación para buscar una alternativa válida, sin trasladarte responsabilidades por actos atribuibles al estudio.",
            en: "We may request clarifications or stop using material when there are reasonable grounds to believe it infringes rights or is unlawful. We will inform you to seek a valid alternative, without shifting responsibility for acts attributable to the studio onto you.",
          },
        ],
      },
      {
        heading: { es: "12. Uso responsable del sitio y de los servicios", en: "12. Responsible use of the site and services" },
        paragraphs: [
          {
            es: "No está permitido:",
            en: "The following is not permitted:",
          },
        ],
        bullets: [
          { es: "Suplantar identidades o proporcionar información falsa para contratar.", en: "Impersonating identities or providing false information to contract." },
          { es: "Solicitar contenidos ilícitos o que vulneren derechos de terceros.", en: "Requesting unlawful content or content that infringes third-party rights." },
          { es: "Utilizar el servicio para fraudes, engaños o actividades prohibidas.", en: "Using the service for fraud, deception, or prohibited activities." },
          { es: "Interferir con la seguridad o el funcionamiento del sitio.", en: "Interfering with site security or operation." },
          { es: "Acceder sin autorización a información, archivos o sistemas.", en: "Accessing information, files, or systems without authorization." },
          { es: "Reproducir o explotar contenidos del sitio sin contar con los derechos o permisos correspondientes.", en: "Reproducing or exploiting site content without the corresponding rights or permissions." },
        ],
        paragraphsAfter: [
          {
            es: "Cualquier medida de restricción deberá responder a una causa objetiva y ser proporcional a la situación. Si afecta un servicio pagado, te informaremos sus consecuencias y resolveremos las cantidades pendientes conforme al contrato y a la ley, sin retenciones automáticas como sanción.",
            en: "Any restriction must respond to an objective cause and be proportionate to the situation. If it affects a paid service, we will inform you of its consequences and resolve outstanding amounts under the contract and the law, without automatic retention as a penalty.",
          },
        ],
      },
      {
        heading: { es: "13. Cancelaciones, reembolsos y atención de inconformidades", en: "13. Cancellations, refunds, and complaint handling" },
        paragraphs: [
          {
            es: "Las solicitudes se atenderán conforme a nuestra Política de Cancelaciones y Reembolsos y a las disposiciones legales aplicables.",
            en: "Requests will be handled under our Cancellation and Refund Policy and applicable legal provisions.",
          },
          {
            es: "Como criterio comercial, no ofrecemos reembolsos parciales: cuando proceda el reembolso de la contratación objeto de la solicitud, será total; cuando no proceda, explicaremos el motivo. Este criterio no limita devoluciones de cantidades cobradas indebidamente, bonificaciones, compensaciones u otros derechos que resulten obligatorios conforme a la ley.",
            en: "As a commercial policy, we do not offer partial refunds: when a refund applies to the engagement subject to the request, it will be total; when it does not, we will explain why. This policy does not limit refunds of improperly charged amounts, credits, compensation, or other rights required by law.",
          },
          {
            es: "El inicio del trabajo o la entrega de un archivo no constituyen, por sí solos, una renuncia a tus derechos ni una causa automática para rechazar cualquier reclamación. También se respetará el derecho de revocación cuando resulte aplicable conforme al artículo 56 de la Ley Federal de Protección al Consumidor.",
            en: "Starting work or delivering a file does not by itself waive your rights or automatically justify rejecting any claim. The right of revocation will also be respected when applicable under Article 56 of the Federal Consumer Protection Law.",
          },
          {
            es: "Si el servicio presenta deficiencias o no se presta por causas imputables al estudio, se atenderán los remedios y, en su caso, las bonificaciones o compensaciones legalmente procedentes, conforme a los artículos 92 Bis y 92 Ter de esa ley.",
            en: "If the service has deficiencies or is not provided due to causes attributable to the studio, the legally applicable remedies and, where relevant, credits or compensation will be addressed under Articles 92 Bis and 92 Ter of that law.",
          },
          {
            es: "Para solicitar atención, escribe a " + CONTACT + " e indica la referencia de tu contratación, la situación y la solución que solicitas. No condicionaremos el ejercicio de tus derechos a requisitos innecesarios ni a renuncias.",
            en: "To request support, write to " + CONTACT + " and include your engagement reference, the situation, and the solution you seek. We will not condition the exercise of your rights on unnecessary requirements or waivers.",
          },
        ],
      },
      {
        heading: { es: "14. Servicios continuos y cobros recurrentes", en: "14. Ongoing services and recurring charges" },
        paragraphs: [
          {
            es: "La contratación de un servicio de producción continua no implica, por sí misma, que autorices cargos recurrentes o renovaciones automáticas.",
            en: "Hiring an ongoing production service does not by itself authorize recurring charges or automatic renewals.",
          },
          {
            es: "Si se ofrece una modalidad de ese tipo, antes de contratar deberemos informar su periodicidad, importe, duración, condiciones de renovación y mecanismo de cancelación, así como obtener tu consentimiento expreso e informado.",
            en: "If such an option is offered, before contracting we must disclose its frequency, amount, duration, renewal conditions, and cancellation mechanism, and obtain your express informed consent.",
          },
          {
            es: "Se habilitará un mecanismo de cancelación inmediata de la suscripción o membresía, sin obstáculos injustificados, y se cumplirán las obligaciones de aviso y consentimiento que correspondan para las renovaciones automáticas, conforme al artículo 76 Bis de la Ley Federal de Protección al Consumidor.",
            en: "An immediate cancellation mechanism for the subscription or membership will be enabled, without unjustified obstacles, and the applicable notice and consent obligations for automatic renewals will be met under Article 76 Bis of the Federal Consumer Protection Law.",
          },
        ],
      },
      {
        heading: { es: "15. Si ocurre un imprevisto", en: "15. If something unexpected happens" },
        paragraphs: [
          {
            es: "Si surge una circunstancia que afecte el calendario o la posibilidad de cumplir, te lo comunicaremos y propondremos una alternativa razonable.",
            en: "If a circumstance affects the schedule or our ability to perform, we will inform you and propose a reasonable alternative.",
          },
          {
            es: "El caso fortuito o la fuerza mayor se evaluarán conforme a sus requisitos legales. No toda falla de internet, de una herramienta de inteligencia artificial o de un proveedor externo constituye automáticamente una causa de exención.",
            en: "Fortuitous events or force majeure will be assessed under their legal requirements. Not every internet failure, AI tool failure, or external provider outage automatically constitutes grounds for exemption.",
          },
          {
            es: "Cuando exista una imposibilidad real de continuar, se determinarán las consecuencias conforme a la legislación y a la Política de Cancelaciones y Reembolsos. No sustituiremos unilateralmente un reembolso legalmente procedente por saldo a favor o por otro servicio.",
            en: "If continuation is genuinely impossible, the consequences will be determined under the law and the Cancellation and Refund Policy. We will not unilaterally replace a legally applicable refund with store credit or another service.",
          },
        ],
      },
      {
        heading: { es: "16. Responsabilidad y solución de diferencias", en: "16. Liability and dispute resolution" },
        paragraphs: [
          {
            es: "Respondemos por el cumplimiento de las obligaciones que nos corresponden y por los actos que legalmente nos sean atribuibles. No se considerará que aceptas riesgos ilimitados por contratar un servicio asistido por inteligencia artificial. Tampoco se excluye de manera general nuestra responsabilidad por la participación de proveedores o herramientas externas.",
            en: "We are responsible for fulfilling our obligations and for acts legally attributable to us. Hiring an AI-assisted service will not be deemed acceptance of unlimited risks. Nor do we generally exclude our responsibility for the involvement of external providers or tools.",
          },
          {
            es: "Si surge una diferencia, puedes comunicarte con nosotros para buscar una solución directa. Este canal es una opción de atención y no un requisito para acudir ante la Procuraduría Federal del Consumidor u otra autoridad competente.",
            en: "If a dispute arises, you can contact us to seek a direct solution. This channel is a service option, not a requirement for going to the Federal Consumer Protection Agency or another competent authority.",
          },
          {
            es: "La interpretación y el cumplimiento de esta política se sujetan a las leyes mexicanas y a los tribunales que resulten competentes conforme a ellas, sin perjuicio de la competencia de la PROFECO ni de los derechos de jurisdicción que legalmente te correspondan.",
            en: "The interpretation and performance of this policy are governed by Mexican law and the courts competent under it, without prejudice to PROFECO's authority or the jurisdictional rights legally available to you.",
          },
        ],
      },
      {
        heading: { es: "17. Cambios a esta política", en: "17. Changes to this policy" },
        paragraphs: [
          {
            es: "Las actualizaciones se publicarán en marketnexa.com.mx con su fecha correspondiente.",
            en: "Updates will be published on marketnexa.com.mx with their corresponding date.",
          },
          {
            es: "Cada contratación se regirá por las condiciones vigentes y aceptadas al momento de formalizarla. Las modificaciones posteriores no reducirán retroactivamente tus derechos ni cambiarán el precio, el alcance o los plazos de un proyecto en curso sin un acuerdo válido.",
            en: "Each engagement will be governed by the conditions in force and accepted when it was formalized. Later changes will not retroactively reduce your rights or alter the price, scope, or deadlines of an ongoing project without a valid agreement.",
          },
          {
            es: "Si alguna disposición resulta inválida o inaplicable, las demás conservarán sus efectos en la medida legalmente posible. Cualquier interpretación deberá respetar los derechos del consumidor y las disposiciones obligatorias aplicables.",
            en: "If any provision is invalid or unenforceable, the others will remain in effect to the extent legally possible. Any interpretation must respect consumer rights and applicable mandatory provisions.",
          },
        ],
      },
    ],
  },
  {
    slug: "politica-de-reembolsos",
    title: { es: "Política de Cancelaciones y Reembolsos", en: "Cancellation and Refund Policy" },
    updated: {
      es: "Última actualización: 9 de diciembre de 2026.",
      en: "Last updated: December 9, 2026.",
    },
    sections: [
      {
        heading: { es: "1. Si tu proyecto necesita cambiar de rumbo", en: "1. If your project needs a change of course" },
        paragraphs: [
          {
            es: "En MarketNexa buscamos que cada contratación tenga un alcance claro y una solución adecuada cuando algo no sale conforme a lo acordado. Esta política explica cómo solicitar una cancelación, cuándo puede proceder un reembolso y cómo atendemos las inconformidades relacionadas con nuestros servicios de diseño.",
            en: "At MarketNexa we aim for every engagement to have a clear scope and an appropriate solution when something does not go as agreed. This policy explains how to request a cancellation, when a refund may apply, and how we handle complaints about our design services.",
          },
          {
            es: "Puedes contactarnos en " + CONTACT + ".",
            en: "You can contact us at " + CONTACT + ".",
          },
          {
            es: "Esta política se complementa con los Términos y Condiciones y con las características de tu contratación. Su aplicación se sujetará a la legislación mexicana y a las buenas prácticas comerciales, sin limitar los derechos que legalmente te correspondan.",
            en: "This policy supplements the Terms and Conditions and the features of your engagement. Its application is subject to Mexican law and good commercial practices, without limiting the rights legally available to you.",
          },
        ],
      },
      {
        heading: { es: "2. Nuestro criterio sobre los reembolsos", en: "2. Our approach to refunds" },
        paragraphs: [
          {
            es: "Como política comercial, manejamos dos resultados: el reembolso total de la contratación objeto de la solicitud o la improcedencia del reembolso. No ofrecemos reembolsos parciales calculados según horas trabajadas, porcentajes de avance o etapas del proceso.",
            en: "As a commercial policy, we handle two outcomes: a full refund of the engagement subject to the request, or no refund. We do not offer partial refunds calculated by hours worked, progress percentages, or process stages.",
          },
          {
            es: "La decisión no queda a la libre discreción del estudio. Revisaremos el motivo de la solicitud, las condiciones ofrecidas, los acuerdos documentados, el estado real del servicio y los derechos que resulten aplicables.",
            en: "The decision is not left to the studio's sole discretion. We will review the reason for the request, the conditions offered, documented agreements, the actual status of the service, and applicable rights.",
          },
          {
            es: "Cuando proceda un reembolso total, comprenderá el importe efectivamente pagado por la contratación correspondiente, incluidos los impuestos cobrados. No descontaremos comisiones de procesamiento ni cargos administrativos por tramitarlo.",
            en: "When a full refund applies, it will cover the amount actually paid for the corresponding engagement, including taxes charged. We will not deduct processing fees or administrative charges for handling it.",
          },
          {
            es: "Este criterio comercial no excluye la devolución de cobros indebidos ni las restituciones, bonificaciones, compensaciones u otras soluciones que sean obligatorias conforme a la ley. Si una disposición exige una solución distinta, se aplicará esa disposición.",
            en: "This commercial policy does not exclude refunds of improper charges or restitutions, credits, compensation, or other remedies required by law. If a legal provision requires a different solution, that provision will apply.",
          },
        ],
      },
      {
        heading: { es: "3. Si decides cancelar antes de comenzar", en: "3. If you cancel before work begins" },
        paragraphs: [
          {
            es: "Puedes solicitar la cancelación desde que se confirma tu contratación. Si aún no has realizado el pago, no habrá una cantidad que reembolsar.",
            en: "You can request cancellation once your engagement is confirmed. If you have not yet paid, there will be no amount to refund.",
          },
          {
            es: "Si el pago ya se realizó, revisaremos si el servicio ha comenzado efectivamente, las condiciones informadas antes de contratar y la existencia de un derecho legal de revocación. La sola recepción del pago o la asignación interna del proyecto no bastan para considerar que el servicio ya fue prestado.",
            en: "If payment has been made, we will review whether the service has effectively begun, the conditions disclosed before contracting, and whether a legal right of revocation exists. Mere receipt of payment or internal project assignment is not enough to consider the service already provided.",
          },
          {
            es: "Cuando corresponda el derecho de revocación previsto en el artículo 56 de la Ley Federal de Protección al Consumidor, podrás ejercerlo sin responsabilidad dentro del plazo legal de cinco días hábiles contado conforme a ese artículo. En servicios, ese supuesto no es aplicable cuando la fecha de prestación se encuentre a diez días hábiles o menos de la fecha de la orden de compra. Esta excepción no elimina los derechos por incumplimiento ni otros que resulten aplicables.",
            en: "When the right of revocation under Article 56 of the Federal Consumer Protection Law applies, you may exercise it without liability within the legal five-business-day period counted as provided in that article. For services, this does not apply when the performance date is ten business days or less from the purchase order date. This exception does not eliminate rights for non-performance or other applicable rights.",
          },
          {
            es: "Fuera de los supuestos legales de revocación, la solicitud se resolverá conforme a las condiciones válidamente informadas y a las circunstancias documentadas del caso.",
            en: "Outside the legal revocation scenarios, the request will be resolved under the conditions validly disclosed and the documented circumstances of the case.",
          },
        ],
      },
      {
        heading: { es: "4. Si el trabajo ya está en desarrollo", en: "4. If work is already underway" },
        paragraphs: [
          {
            es: "El inicio del proceso creativo no significa que cualquier cancelación deba rechazarse, pero tampoco genera automáticamente el derecho a recuperar el pago por un cambio de decisión.",
            en: "Starting the creative process does not mean every cancellation must be rejected, but it does not automatically create a right to recover payment due to a change of mind either.",
          },
          {
            es: "Para resolver la solicitud distinguiremos entre:",
            en: "To resolve the request we will distinguish between:",
          },
        ],
        bullets: [
          { es: "Un cambio de preferencia, de estrategia o de necesidades de tu parte.", en: "A change in your preferences, strategy, or needs." },
          { es: "Una petición de modificar el alcance originalmente contratado.", en: "A request to modify the originally contracted scope." },
          { es: "Un retraso o incumplimiento atribuible al estudio.", en: "A delay or breach attributable to the studio." },
          { es: "Una circunstancia que impida continuar con el servicio.", en: "A circumstance that prevents the service from continuing." },
        ],
        paragraphsAfter: [
          {
            es: "No realizaremos descuentos por avance para ofrecerte un reembolso parcial como alternativa comercial. Te comunicaremos si procede el reembolso total o por qué no procede, sin perjuicio de la solución que exija la ley.",
            en: "We will not apply progress-based discounts to offer a partial refund as a commercial alternative. We will tell you whether a full refund applies or why it does not, without prejudice to any solution required by law.",
          },
          {
            es: "Si faltan materiales, instrucciones o aprobaciones de tu parte, te informaremos qué necesitamos y cómo afecta al calendario. La falta de respuesta no implica la pérdida automática del pago ni nos autoriza a dar por cumplido un servicio que no se ha prestado.",
            en: "If materials, instructions, or approvals from you are missing, we will tell you what we need and how it affects the schedule. Lack of response does not automatically forfeit payment or authorize us to treat an unperformed service as complete.",
          },
        ],
      },
      {
        heading: { es: "5. Cuando lo entregado no corresponde a lo contratado", en: "5. When the delivery does not match the agreement" },
        paragraphs: [
          {
            es: "Si recibes archivos incompletos, materiales con errores atribuibles al estudio o una entrega que no reúne las características acordadas, comunícanos la situación para revisarla.",
            en: "If you receive incomplete files, materials with errors attributable to the studio, or a delivery that does not meet the agreed features, notify us so we can review it.",
          },
          {
            es: "Según la naturaleza del problema y los derechos aplicables, podrá corresponder corregir, completar o volver a prestar el servicio, o realizar el reembolso procedente. No te obligaremos a aceptar una corrección como única solución cuando la ley te reconozca otra opción.",
            en: "Depending on the nature of the problem and applicable rights, the appropriate remedy may be correction, completion, re-performance, or a refund. We will not force you to accept a correction as the only solution when the law grants you another option.",
          },
          {
            es: "Los ajustes necesarios para cumplir lo originalmente contratado no se tratarán como una ampliación de alcance ni generarán cargos adicionales.",
            en: "Adjustments needed to meet what was originally contracted will not be treated as a scope expansion or generate additional charges.",
          },
          {
            es: "El uso de inteligencia artificial no constituye una justificación para entregar materiales deficientes o distintos de lo ofrecido. Tampoco la descarga de un archivo o la aprobación de una etapa eliminan, por sí mismas, el derecho a reclamar un incumplimiento.",
            en: "The use of artificial intelligence is not a justification for delivering deficient or different materials than offered. Nor does downloading a file or approving a stage by itself eliminate the right to claim non-performance.",
          },
        ],
      },
      {
        heading: { es: "6. Cuándo puede no proceder un reembolso", en: "6. When a refund may not apply" },
        paragraphs: [
          {
            es: "Podrá no proceder el reembolso cuando el servicio se haya prestado conforme a lo contratado y la solicitud se base únicamente en:",
            en: "A refund may not apply when the service was provided as contracted and the request is based solely on:",
          },
        ],
        bullets: [
          { es: "Un cambio posterior de opinión, estrategia o necesidades.", en: "A later change of opinion, strategy, or needs." },
          { es: "La decisión de no utilizar los materiales, sin que exista un incumplimiento del estudio.", en: "The decision not to use the materials, without any breach by the studio." },
          { es: "La solicitud de piezas, formatos o actividades que no estaban incluidos.", en: "A request for pieces, formats, or activities that were not included." },
          { es: "La falta de resultados comerciales que no fueron expresamente garantizados.", en: "Lack of commercial results that were not expressly guaranteed." },
          { es: "Diferencias de gusto que no impliquen una desviación respecto de las instrucciones y características acordadas.", en: "Differences of taste that do not represent a deviation from the agreed instructions and features." },
        ],
        paragraphsAfter: [
          {
            es: "Estas circunstancias se revisarán individualmente. No bastará con afirmar que un servicio es «personalizado», «digital» o «generado con inteligencia artificial» para rechazar una solicitud.",
            en: "These circumstances will be reviewed individually. It is not enough to claim that a service is “custom,” “digital,” or “AI-generated” to reject a request.",
          },
          {
            es: "Cualquier negativa deberá explicar sus motivos y respetar los derechos de revocación, reclamación y demás derechos que sean aplicables.",
            en: "Any denial must explain its reasons and respect revocation, claim, and other applicable rights.",
          },
        ],
      },
      {
        heading: { es: "7. Si el estudio no puede cumplir", en: "7. If the studio cannot perform" },
        paragraphs: [
          {
            es: "Si advertimos que no podremos prestar el servicio en las condiciones acordadas, te lo comunicaremos y explicaremos las alternativas disponibles.",
            en: "If we determine that we cannot provide the service under the agreed conditions, we will inform you and explain the available alternatives.",
          },
          {
            es: "Podremos proponerte un nuevo calendario o una modificación del alcance, pero no los aplicaremos sin tu aceptación. Si corresponde cancelar y reembolsar, no sustituiremos el dinero por otro servicio, un cupón o saldo a favor sin tu consentimiento.",
            en: "We may propose a new schedule or a scope change, but will not apply them without your acceptance. If cancellation and refund are appropriate, we will not replace the money with another service, coupon, or store credit without your consent.",
          },
          {
            es: "Cuando el incumplimiento sea atribuible al estudio, se respetarán también las bonificaciones, compensaciones y demás consecuencias que establezca la legislación aplicable.",
            en: "When non-performance is attributable to the studio, credits, compensation, and other consequences established by applicable law will also be respected.",
          },
          {
            es: "Los imprevistos y las causas de fuerza mayor se evaluarán conforme a sus requisitos legales; no serán una razón automática para retener el pago.",
            en: "Unexpected events and force majeure will be assessed under their legal requirements; they will not be an automatic reason to retain payment.",
          },
        ],
      },
      {
        heading: { es: "8. Cargos duplicados, incorrectos o no reconocidos", en: "8. Duplicate, incorrect, or unrecognized charges" },
        paragraphs: [
          {
            es: "Si identificas un posible error en el cobro, puedes reportarlo a " + CONTACT + ".",
            en: "If you identify a possible billing error, you can report it to " + CONTACT + ".",
          },
        ],
        bullets: [
          { es: "Si confirmamos un cargo duplicado, devolveremos íntegramente el cargo adicional.", en: "If we confirm a duplicate charge, we will fully refund the additional charge." },
          { es: "Si confirmamos un cobro superior al autorizado, corregiremos la diferencia cobrada indebidamente.", en: "If we confirm a charge above the authorized amount, we will correct the improperly charged difference." },
          { es: "Si reportas un cargo no reconocido, revisaremos los registros disponibles y colaboraremos en la aclaración con el proveedor de pagos o la institución correspondiente.", en: "If you report an unrecognized charge, we will review available records and cooperate in clarifying it with the payment provider or relevant institution." },
        ],
        paragraphsAfter: [
          {
            es: "La devolución de un cargo duplicado o de una cantidad cobrada en exceso es una corrección de cobro, no un reembolso parcial por avance del proyecto.",
            en: "Refunding a duplicate charge or an overcharged amount is a billing correction, not a partial refund based on project progress.",
          },
          {
            es: "Puedes acudir directamente a la institución emisora de tu tarjeta. Contactarnos primero no es un requisito para ejercer tus derechos ni suspende los plazos de aclaración establecidos por tu banco.",
            en: "You may go directly to your card's issuing institution. Contacting us first is not a requirement to exercise your rights and does not suspend the clarification periods set by your bank.",
          },
        ],
      },
      {
        heading: { es: "9. Cómo presentar tu solicitud", en: "9. How to submit your request" },
        paragraphs: [
          {
            es: "Escribe a " + CONTACT + " con el asunto «Revisión de contratación MNX» e incluye la referencia o folio de tu contratación, el motivo de la solicitud y la solución que buscas, la fecha e importe de la operación cuando se trate de un cobro, y un medio para comunicarnos contigo.",
            en: "Write to " + CONTACT + " with the subject “MNX Engagement Review” and include your engagement reference or ID, the reason for the request and the solution you seek, the date and amount of the transaction when it concerns a charge, and a way for us to contact you.",
          },
        ],
        paragraphsAfter: [
          {
            es: "Si la solicitud se refiere a un cobro, podremos pedir información limitada para identificar la operación, como su fecha, importe y los últimos cuatro dígitos de la tarjeta.",
            en: "If the request concerns a charge, we may ask for limited information to identify the transaction, such as its date, amount, and the last four digits of the card.",
          },
          {
            es: "No envíes el número completo de tu tarjeta, su código de seguridad, contraseñas ni códigos de autenticación.",
            en: "Do not send your full card number, security code, passwords, or authentication codes.",
          },
          {
            es: "La solicitud también podrá presentarse por los medios que reconozca la legislación aplicable. No exigiremos documentos que ya obren en nuestro poder ni información ajena a la revisión del caso.",
            en: "The request may also be submitted through the channels recognized by applicable law. We will not require documents already in our possession or information unrelated to the review of the case.",
          },
        ],
      },
      {
        heading: { es: "10. Cómo te comunicamos la resolución", en: "10. How we communicate the resolution" },
        paragraphs: [
          {
            es: "Confirmaremos la recepción y revisaremos la solicitud sin demoras injustificadas. Si hace falta información indispensable, te indicaremos cuál es y para qué la necesitamos.",
            en: "We will confirm receipt and review the request without unjustified delay. If essential information is missing, we will tell you what it is and why we need it.",
          },
          {
            es: "Te comunicaremos por escrito:",
            en: "We will communicate to you in writing:",
          },
        ],
        bullets: [
          { es: "El resultado de la revisión.", en: "The outcome of the review." },
          { es: "Los motivos de la decisión.", en: "The reasons for the decision." },
          { es: "La solución que corresponda.", en: "The applicable solution." },
          { es: "Cuando exista un reembolso, el importe y la información disponible sobre su trámite.", en: "Where a refund applies, the amount and available information about its processing." },
        ],
        paragraphsAfter: [
          {
            es: "La atención se realizará dentro de los plazos legales aplicables a la naturaleza de la reclamación. La revisión interna o la participación de un proveedor de pagos no se utilizarán para ampliar esos plazos ni para condicionar un derecho legal a una autorización discrecional del estudio.",
            en: "Support will be provided within the legal periods applicable to the nature of the claim. Internal review or the involvement of a payment provider will not be used to extend those periods or condition a legal right on the studio's discretionary authorization.",
          },
          {
            es: "Si no estás conforme, puedes solicitar una nueva revisión aportando los elementos que consideres pertinentes, sin que esto sea obligatorio antes de acudir a otra instancia.",
            en: "If you disagree, you may request a new review by providing the elements you consider relevant, without this being mandatory before going to another authority.",
          },
        ],
      },
      {
        heading: { es: "11. Cómo se realiza el reembolso", en: "11. How the refund is made" },
        paragraphs: [
          {
            es: "Nuestros servicios se pagan exclusivamente mediante tarjeta de crédito o débito. Por ello, los reembolsos se tramitarán al mismo medio de pago y a favor de quien realizó el pago.",
            en: "Our services are paid exclusively by credit or debit card. Refunds will therefore be processed to the same payment method and in favor of the person who made the payment.",
          },
          {
            es: "Si la tarjeta fue sustituida, cancelada o presenta alguna limitación, revisaremos con el proveedor de pagos y, cuando corresponda, con la institución emisora el procedimiento que permita devolver los recursos de manera segura. Esta situación no extingue un reembolso procedente.",
            en: "If the card was replaced, canceled, or has a limitation, we will review with the payment provider and, where appropriate, the issuing institution the procedure to return the funds securely. This situation does not extinguish an applicable refund.",
          },
          {
            es: "Una vez determinado que corresponde devolver el dinero, tramitaremos el reembolso sin demoras injustificadas y dentro del plazo legal aplicable. Te proporcionaremos la referencia o constancia disponible.",
            en: "Once it is determined that a refund is due, we will process it without unjustified delay and within the applicable legal period. We will provide the available reference or confirmation.",
          },
          {
            es: "El tiempo para que el abono aparezca en tu estado de cuenta puede depender de la institución emisora. Te informaremos el plazo estimado que comunique el proveedor y daremos seguimiento si el movimiento no se refleja dentro de ese periodo.",
            en: "The time for the credit to appear on your statement may depend on the issuing institution. We will inform you of the estimated period reported by the provider and follow up if the transaction does not appear within that time.",
          },
        ],
      },
      {
        heading: { es: "12. Los materiales después de una cancelación", en: "12. Materials after a cancellation" },
        paragraphs: [
          {
            es: "Si la contratación se cancela con reembolso total, documentaremos sus efectos sobre los materiales del proyecto y los derechos que correspondan conforme a la ley y a los acuerdos válidos de la contratación.",
            en: "If the engagement is canceled with a full refund, we will document its effects on project materials and the rights that apply under the law and valid engagement agreements.",
          },
          {
            es: "La recepción de propuestas o archivos no concede, por sí sola, derechos distintos de los pactados. A su vez, la cancelación no nos autoriza a reutilizar tus marcas, datos personales o materiales confidenciales en otros proyectos.",
            en: "Receiving proposals or files does not by itself grant rights other than those agreed. Likewise, cancellation does not authorize us to reuse your trademarks, personal data, or confidential materials in other projects.",
          },
          {
            es: "La supresión y conservación de información se realizarán conforme a nuestra Política de Privacidad y a las obligaciones legales aplicables.",
            en: "The deletion and retention of information will be carried out under our Privacy Policy and applicable legal obligations.",
          },
        ],
      },
      {
        heading: { es: "13. Tus derechos y las actualizaciones de esta política", en: "13. Your rights and updates to this policy" },
        paragraphs: [
          {
            es: "Esta política no exige que renuncies a reclamaciones, aclaraciones bancarias, bonificaciones, compensaciones o acciones que legalmente te correspondan.",
            en: "This policy does not require you to waive claims, bank clarifications, credits, compensation, or actions legally available to you.",
          },
          {
            es: "Puedes acudir ante la Procuraduría Federal del Consumidor o las demás autoridades competentes sin agotar previamente una revisión interna.",
            en: "You may go to the Federal Consumer Protection Agency or other competent authorities without first exhausting an internal review.",
          },
          {
            es: "Las actualizaciones se publicarán en marketnexa.com.mx con su fecha correspondiente. Cada contratación conservará las condiciones que le resulten aplicables desde su celebración; una modificación posterior no podrá reducir retroactivamente tus derechos ni utilizarse para rechazar una solicitud que antes resultaba procedente.",
            en: "Updates will be published on marketnexa.com.mx with their corresponding date. Each engagement will retain the conditions applicable from its execution; a later change may not retroactively reduce your rights or be used to reject a request that previously applied.",
          },
        ],
      },
    ],
  },
];

export function getLegalDoc(slug: string): LegalDoc | undefined {
  return legalDocs.find((doc) => doc.slug === slug);
}
