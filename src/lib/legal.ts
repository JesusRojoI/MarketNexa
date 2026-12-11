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
  subtitle: Localized;
  updated: Localized;
  sections: LegalSection[];
}

export const legalDocs: LegalDoc[] = [
  {
    slug: "aviso-de-privacidad",
    title: { es: "Política de Privacidad", en: "Privacy Policy" },
    subtitle: {
      es: "Política de Privacidad – TECNOSISTEMAS COMPUTACIONALES 2000, S.A. DE C.V. (MARKETNEXA)",
      en: "Privacy Policy – TECNOSISTEMAS COMPUTACIONALES 2000, S.A. DE C.V. (MARKETNEXA)",
    },
    updated: {
      es: "Fecha de última actualización: 11 de diciembre de 2026",
      en: "Last updated: December 11, 2026",
    },
    sections: [
      {
        heading: { es: "MARKETNEXA 1. Quién cuida tu información", en: "MARKETNEXA 1. Who takes care of your information" },
        paragraphs: [
          {
            es: "TECNOSISTEMAS COMPUTACIONALES 2000, S.A. DE C.V. (RFC: TCD240411RT1) con domicilio en Casa del Obrero Mundial 410, Narvarte Poniente, Benito Juárez, Ciudad de México, Código Postal 03100 es el responsable del tratamiento de tus datos personales.",
            en: "TECNOSISTEMAS COMPUTACIONALES 2000, S.A. DE C.V. (tax ID: TCD240411RT1), with address at Casa del Obrero Mundial 410, Narvarte Poniente, Benito Juárez, Mexico City, Postal Code 03100, is responsible for processing your personal data.",
          },
          {
            es: "Esta Política de Privacidad constituye nuestro aviso de privacidad integral. Aquí explicamos qué información podemos solicitarte, para qué la utilizamos y cómo puedes ejercer tus derechos cuando visitas marketnexa.com.mx, te comunicas con nosotros o contratas nuestros servicios de diseño.",
            en: "This Privacy Policy constitutes our comprehensive privacy notice. Here we explain what information we may request from you, what we use it for, and how you can exercise your rights when you visit marketnexa.com.mx, contact us, or hire our design services.",
          },
          {
            es: "El tratamiento de tus datos se realiza conforme a la Ley Federal de Protección de Datos Personales en Posesión de los Particulares y demás disposiciones aplicables.",
            en: "Your data is processed in accordance with Mexico's Federal Law on the Protection of Personal Data Held by Private Parties and other applicable provisions.",
          },
          {
            es: "Puedes contactar a la persona o área encargada de atender asuntos de privacidad a través de:",
            en: "You may contact the person or area responsible for handling privacy matters through:",
          },
        ],
        bullets: [
          { es: "Correo electrónico: consulta@marketnexa.com.mx", en: "Email: consulta@marketnexa.com.mx" },
          { es: "Teléfono de contacto: (+52) 1 55 5639 4476", en: "Contact phone: (+52) 1 55 5639 4476" },
          {
            es: "Domicilio: Casa del Obrero Mundial 410, Narvarte Poniente, Benito Juárez, Ciudad de México, Código Postal 03100.",
            en: "Address: Casa del Obrero Mundial 410, Narvarte Poniente, Benito Juárez, Mexico City, Postal Code 03100.",
          },
        ],
      },
      {
        heading: { es: "MARKETNEXA 2. La información que podemos recibir", en: "MARKETNEXA 2. The information we may receive" },
        paragraphs: [
          {
            es: "Los datos que tratamos dependen de cómo interactúas con el estudio y del servicio que solicitas. No todos son necesarios en cada proyecto.",
            en: "The data we process depends on how you interact with the studio and on the service you request. Not all of it is necessary for every project.",
          },
          {
            es: "Podemos recibir las siguientes categorías de información:",
            en: "We may receive the following categories of information:",
          },
        ],
        bullets: [
          {
            es: "Datos de identificación y contacto: Nombre, correo electrónico, teléfono y, cuando corresponda, nombre de la organización que representas y cargo.",
            en: "Identification and contact data: Name, email address, phone number and, where applicable, the name of the organization you represent and your position.",
          },
          {
            es: "Datos de contratación: Servicios solicitados, alcance del proyecto, comunicaciones, instrucciones, aprobaciones y antecedentes de atención.",
            en: "Engagement data: Requested services, project scope, communications, instructions, approvals, and service history.",
          },
          {
            es: "Datos fiscales: RFC, nombre o denominación, domicilio fiscal y demás información necesaria para emitir comprobantes cuando los solicites.",
            en: "Tax data: Tax ID (RFC), name or corporate name, tax address, and other information necessary to issue receipts when you request them.",
          },
          {
            es: "Información de la operación: Importe, fecha, referencia, estado del pago y datos necesarios para identificar y conciliar la contratación o gestionar una devolución.",
            en: "Transaction information: Amount, date, reference, payment status, and the data necessary to identify and reconcile the engagement or process a refund.",
          },
          {
            es: "Materiales del proyecto: Textos, fotografías, imágenes, documentos y otros archivos que nos proporciones, únicamente en la medida en que contengan datos de personas físicas.",
            en: "Project materials: Texts, photographs, images, documents, and other files you provide to us, solely to the extent that they contain data of natural persons.",
          },
          {
            es: "Datos técnicos de navegación: La información que se genere mediante las tecnologías efectivamente utilizadas en el sitio, conforme al apartado MARKETNEXA 7.",
            en: "Technical browsing data: The information generated by the technologies actually used on the site, in accordance with section MARKETNEXA 7.",
          },
        ],
        paragraphsAfter: [
          {
            es: "Recibimos principalmente información que tú nos proporcionas mediante los canales de contacto, el proceso de contratación y el desarrollo del proyecto. También podemos recibir confirmaciones de los proveedores que intervengan en la operación, en la medida necesaria para prestar el servicio.",
            en: "We mainly receive information that you provide to us through the contact channels, the engagement process, and project development. We may also receive confirmations from the providers involved in the operation, to the extent necessary to provide the service.",
          },
          {
            es: "No solicitamos datos personales sensibles como parte ordinaria de nuestros servicios. Evita incluir información sobre salud, creencias, opiniones políticas, origen étnico, vida sexual u otros aspectos sensibles en tus mensajes o archivos. Si un proyecto requiriera excepcionalmente su tratamiento, antes se definirán las condiciones correspondientes y se recabará el consentimiento expreso y por escrito cuando resulte exigible.",
            en: "We do not request sensitive personal data as a regular part of our services. Avoid including information about health, beliefs, political opinions, ethnic origin, sexual life, or other sensitive aspects in your messages or files. If a project exceptionally required such processing, the relevant conditions would be defined beforehand and express written consent would be obtained where required.",
          },
        ],
      },
      {
        heading: { es: "MARKETNEXA 3. Para qué utilizamos tus datos", en: "MARKETNEXA 3. What we use your data for" },
        paragraphs: [
          {
            es: "Utilizamos la información necesaria para:",
            en: "We use the information necessary to:",
          },
        ],
        bullets: [
          {
            es: "Atender preguntas, solicitudes de información y propuestas de proyectos.",
            en: "Respond to questions, information requests, and project proposals.",
          },
          {
            es: "Preparar estimaciones y definir el alcance de los servicios.",
            en: "Prepare estimates and define the scope of the services.",
          },
          {
            es: "Identificar a la persona contratante y mantener comunicación sobre su proyecto.",
            en: "Identify the contracting party and maintain communication about their project.",
          },
          {
            es: "Gestionar contrataciones, pagos, comprobantes fiscales y aclaraciones.",
            en: "Manage engagements, payments, tax receipts, and clarifications.",
          },
          {
            es: "Desarrollar propuestas creativas, recibir comentarios, realizar los ajustes acordados y entregar los materiales contratados.",
            en: "Develop creative proposals, receive feedback, make the agreed adjustments, and deliver the contracted materials.",
          },
          {
            es: "Dar seguimiento a solicitudes de cancelación, reembolso o atención posterior.",
            en: "Follow up on cancellation or refund requests and after-sales support.",
          },
          {
            es: "Proteger la operación del sitio y prevenir usos indebidos.",
            en: "Protect the operation of the site and prevent improper use.",
          },
          {
            es: "Cumplir obligaciones legales y atender requerimientos de autoridades competentes.",
            en: "Comply with legal obligations and respond to requests from competent authorities.",
          },
        ],
        paragraphsAfter: [
          {
            es: "Estas son finalidades necesarias para atender tu solicitud, desarrollar la relación de servicios o cumplir las obligaciones que correspondan. Si decides no proporcionar algún dato indispensable, te explicaremos qué parte de la atención o del servicio no podremos realizar.",
            en: "These are purposes necessary to handle your request, develop the service relationship, or comply with the applicable obligations. If you decide not to provide any essential data, we will explain which part of the support or service we will not be able to provide.",
          },
          {
            es: "El envío de publicidad, la prospección comercial o la publicación de proyectos con datos personales no se consideran necesarios para prestar nuestros servicios. Si proponemos utilizar tu información para alguno de esos fines, te lo informaremos previamente y habilitaremos el mecanismo de autorización o negativa que corresponda. Negarte no afectará la contratación ni la atención de tu proyecto.",
            en: "Sending advertising, commercial prospecting, or publishing projects containing personal data are not considered necessary to provide our services. If we propose to use your information for any of those purposes, we will inform you beforehand and enable the corresponding authorization or refusal mechanism. Refusing will not affect the engagement or the service of your project.",
          },
          {
            es: "Puedes comunicar tu negativa a los usos no necesarios en consulta@marketnexa.com.mx, con el asunto “Preferencias de privacidad”.",
            en: "You may communicate your refusal of non-essential uses at consulta@marketnexa.com.mx, with the subject “Privacy preferences”.",
          },
        ],
      },
      {
        heading: { es: "MARKETNEXA 4. Tus materiales y el uso de inteligencia artificial", en: "MARKETNEXA 4. Your materials and the use of artificial intelligence" },
        paragraphs: [
          {
            es: "Nuestro proceso creativo combina herramientas de inteligencia artificial con dirección y revisión humana. Esto no significa que todos los datos que recibimos deban incorporarse a esas herramientas.",
            en: "Our creative process combines artificial intelligence tools with human direction and review. This does not mean that all the data we receive must be incorporated into those tools.",
          },
          {
            es: "Antes de utilizar materiales que contengan datos personales en una herramienta externa, evaluaremos si su incorporación es necesaria para el proyecto y procuraremos utilizar versiones sin datos personales, anonimizadas o limitadas a la información indispensable.",
            en: "Before using materials that contain personal data in an external tool, we will assess whether their incorporation is necessary for the project and will endeavor to use versions without personal data, anonymized, or limited to essential information.",
          },
          {
            es: "Cuando una herramienta de inteligencia artificial intervenga en el tratamiento de datos personales, su uso deberá ajustarse a las finalidades informadas, a las condiciones aplicables al proveedor y a las obligaciones de privacidad y confidencialidad correspondientes.",
            en: "When an artificial intelligence tool is involved in the processing of personal data, its use must comply with the disclosed purposes, the conditions applicable to the provider, and the corresponding privacy and confidentiality obligations.",
          },
          {
            es: "La contratación del servicio no constituye, por sí misma, una autorización para utilizar tus datos personales en el entrenamiento general de modelos ni para permitir que terceros los aprovechen con fines propios. Cualquier tratamiento adicional deberá contar con el fundamento y, cuando corresponda, con el consentimiento exigidos por la legislación aplicable.",
            en: "Engaging the service does not by itself constitute authorization to use your personal data for general model training or to allow third parties to use it for their own purposes. Any additional processing must have the legal basis and, where applicable, the consent required by applicable law.",
          },
          {
            es: "Si compartes datos de otras personas dentro de los materiales del proyecto, deberás contar con las autorizaciones o con otra base jurídica que permita su entrega y uso para el servicio solicitado. Esta condición no sustituye las obligaciones que nos correspondan respecto de esa información.",
            en: "If you share other people's data within the project materials, you must have the authorizations or another legal basis that permits its delivery and use for the requested service. This condition does not replace our obligations regarding that information.",
          },
        ],
      },
      {
        heading: { es: "MARKETNEXA 5. Quién puede intervenir en el tratamiento", en: "MARKETNEXA 5. Who may participate in the processing" },
        paragraphs: [
          {
            es: "Para operar el sitio y prestar los servicios podemos apoyarnos en proveedores de infraestructura tecnológica, almacenamiento, comunicación, gestión de proyectos, procesamiento de pagos y herramientas creativas, según lo requiera cada contratación.",
            en: "To operate the site and provide the services, we may rely on providers of technology infrastructure, storage, communications, project management, payment processing, and creative tools, as each engagement requires.",
          },
          {
            es: "Cuando estos proveedores traten datos exclusivamente por nuestra cuenta y siguiendo nuestras instrucciones, actuarán como encargados y deberán sujetarse a las condiciones de confidencialidad, seguridad y tratamiento correspondientes. Su participación puede implicar infraestructura ubicada en México o en el extranjero.",
            en: "When these providers process data exclusively on our behalf and following our instructions, they will act as processors and must comply with the corresponding confidentiality, security, and processing conditions. Their participation may involve infrastructure located in Mexico or abroad.",
          },
          {
            es: "Si un proveedor determina sus propias finalidades de tratamiento, su intervención deberá evaluarse conforme a las reglas aplicables a las transferencias y, en su caso, a su propio aviso de privacidad. No consideraremos a todos los proveedores como encargados únicamente por prestar un servicio tecnológico.",
            en: "If a provider determines its own processing purposes, its involvement must be assessed in accordance with the rules applicable to transfers and, where applicable, its own privacy notice. We will not consider all providers as processors merely because they provide a technology service.",
          },
          {
            es: "Las transferencias nacionales o internacionales que requieran tu consentimiento se informarán antes de realizarlas, indicando el destinatario o su categoría, la finalidad y el mecanismo para manifestar tu decisión. También podrán comunicarse datos cuando una disposición legal lo permita o una autoridad competente los requiera, dentro de los límites aplicables.",
            en: "National or international transfers requiring your consent will be disclosed before they are made, indicating the recipient or its category, the purpose, and the mechanism to express your decision. Data may also be disclosed when a legal provision permits it or a competent authority requires it, within the applicable limits.",
          },
        ],
      },
      {
        heading: { es: "MARKETNEXA 6. Cómo protegemos y conservamos la información", en: "MARKETNEXA 6. How we protect and retain information" },
        paragraphs: [
          {
            es: "Aplicaremos medidas de seguridad administrativas, técnicas y físicas acordes con la naturaleza de los datos y los riesgos de su tratamiento. El acceso deberá limitarse a quienes necesiten la información para desarrollar sus funciones y estén sujetos a deberes de confidencialidad.",
            en: "We will apply administrative, technical, and physical security measures appropriate to the nature of the data and the risks of its processing. Access must be limited to those who need the information to perform their duties and are subject to confidentiality obligations.",
          },
          {
            es: "Conservaremos los datos durante el tiempo necesario para atender la solicitud o el proyecto y, posteriormente, durante los plazos que resulten aplicables para cumplir obligaciones fiscales, comerciales o de otra naturaleza, así como para atender responsabilidades derivadas de la relación.",
            en: "We will retain the data for the time necessary to handle the request or project and, subsequently, for the periods applicable to comply with tax, commercial, or other obligations, as well as to address liabilities arising from the relationship.",
          },
          {
            es: "La conservación de documentos por una obligación legal no autoriza su utilización para fines distintos de los que justifiquen mantenerlos.",
            en: "Retaining documents due to a legal obligation does not authorize their use for purposes other than those that justify keeping them.",
          },
          {
            es: "Cuando corresponda, los datos se bloquearán y posteriormente se suprimirán de forma segura, conforme a la legislación aplicable. Si identificamos una vulneración de seguridad que afecte significativamente tus derechos patrimoniales o morales, te informaremos de manera inmediata para que puedas tomar las medidas de protección pertinentes.",
            en: "Where appropriate, the data will be blocked and subsequently securely deleted in accordance with applicable law. If we identify a security breach that significantly affects your financial or moral rights, we will notify you immediately so that you can take the appropriate protective measures.",
          },
        ],
      },
      {
        heading: { es: "MARKETNEXA 7. Cookies y otras tecnologías del sitio", en: "MARKETNEXA 7. Cookies and other site technologies" },
        paragraphs: [
          {
            es: "El uso de cookies u otras tecnologías deberá corresponder a las funciones efectivamente habilitadas en marketnexa.com.mx.",
            en: "The use of cookies or other technologies must correspond to the functions actually enabled on marketnexa.com.mx.",
          },
          {
            es: "Cuando se utilicen tecnologías necesarias para funciones que solicites, como mantener los servicios seleccionados en el carrito o facilitar el proceso de contratación, su alcance se limitará a esas funciones.",
            en: "When technologies necessary for functions you request are used, such as keeping selected services in the cart or facilitating the engagement process, their scope will be limited to those functions.",
          },
          {
            es: "Antes de utilizar tecnologías adicionales que recaben datos personales para medición, personalización o publicidad, se informarán sus características, los datos que obtienen, sus finalidades y las opciones disponibles para administrarlas. Cuando corresponda, se solicitará tu consentimiento antes de activarlas.",
            en: "Before using additional technologies that collect personal data for measurement, personalization, or advertising, their characteristics, the data they collect, their purposes, and the options available to manage them will be disclosed. Where applicable, your consent will be requested before activating them.",
          },
          {
            es: "Puedes consultar las opciones de tu navegador para bloquear o eliminar cookies. Algunas funciones del sitio podrían dejar de estar disponibles si impides el uso de las tecnologías necesarias para su operación.",
            en: "You can check your browser options to block or delete cookies. Some site functions may become unavailable if you prevent the use of the technologies necessary for its operation.",
          },
          {
            es: "Para conocer las tecnologías activas y la forma de deshabilitarlas, puedes escribir a consulta@marketnexa.com.mx, con el asunto “Tecnologías del sitio”.",
            en: "To learn about active technologies and how to disable them, you may write to consulta@marketnexa.com.mx, with the subject “Site technologies”.",
          },
        ],
      },
      {
        heading: { es: "MARKETNEXA 8. Los derechos que tienes sobre tus datos", en: "MARKETNEXA 8. Your rights over your data" },
        paragraphs: [
          {
            es: "Puedes ejercer tus derechos de acceso, rectificación, cancelación y oposición, conocidos como derechos ARCO:",
            en: "You may exercise your rights of access, rectification, cancellation, and opposition, known as ARCO rights:",
          },
        ],
        bullets: [
          {
            es: "Acceso: Conocer qué datos personales tenemos sobre ti y las condiciones de su tratamiento.",
            en: "Access: Know what personal data we hold about you and the conditions of its processing.",
          },
          {
            es: "Rectificación: Solicitar la corrección de datos inexactos o incompletos.",
            en: "Rectification: Request the correction of inaccurate or incomplete data.",
          },
          {
            es: "Cancelación: Pedir que dejemos de tratar tus datos y que se realice su bloqueo y supresión cuando proceda.",
            en: "Cancellation: Request that we stop processing your data and that it be blocked and deleted where appropriate.",
          },
          {
            es: "Oposición: Solicitar, por causa legítima, que tus datos no se utilicen para determinados tratamientos.",
            en: "Opposition: Request, for a legitimate cause, that your data not be used for certain processing.",
          },
        ],
        paragraphsAfter: [
          {
            es: "También puedes solicitar la limitación del uso o divulgación de tu información y revocar el consentimiento que hayas otorgado. La revocación no tiene efectos retroactivos y no impide los tratamientos que deban continuar por una obligación legal o por otro supuesto permitido por la ley.",
            en: "You may also request the limitation of the use or disclosure of your information and revoke the consent you have granted. Revocation is not retroactive and does not prevent processing that must continue due to a legal obligation or another basis permitted by law.",
          },
        ],
      },
      {
        heading: { es: "MARKETNEXA 9. Cómo presentar una solicitud de privacidad", en: "MARKETNEXA 9. How to submit a privacy request" },
        paragraphs: [
          {
            es: "Envía tu solicitud a consulta@marketnexa.com.mx, con el asunto “Solicitud de privacidad MARKETNEXA”, e incluye:",
            en: "Send your request to consulta@marketnexa.com.mx, with the subject “MARKETNEXA Privacy Request”, including:",
          },
        ],
        bullets: [
          {
            es: "Paso 1: Tu nombre y un medio para comunicarte la respuesta.",
            en: "Step 1: Your name and a means by which we can communicate the response.",
          },
          {
            es: "Paso 2: La descripción clara de los datos relacionados con tu solicitud.",
            en: "Step 2: A clear description of the data related to your request.",
          },
          {
            es: "Paso 3: El derecho que deseas ejercer o lo que solicitas respecto de tu información.",
            en: "Step 3: The right you wish to exercise or what you request regarding your information.",
          },
          {
            es: "Paso 4: Los documentos necesarios para acreditar tu identidad y, si actúas mediante representante, su identidad y representación.",
            en: "Step 4: The documents necessary to prove your identity and, if you act through a representative, their identity and representation.",
          },
          {
            es: "Paso 5: Cualquier referencia que facilite localizar los datos, como el número o la fecha de contratación.",
            en: "Step 5: Any reference that helps locate the data, such as the engagement number or date.",
          },
        ],
        paragraphsAfter: [
          {
            es: "Si solicitas una rectificación, indica qué información debe corregirse y acompaña los documentos que sustenten el cambio.",
            en: "If you request a rectification, state what information should be corrected and include the documents supporting the change.",
          },
          {
            es: "Solicitaremos únicamente la información necesaria para verificar tu identidad y atender el trámite. Si hace falta algún elemento, te lo comunicaremos conforme al procedimiento legal aplicable.",
            en: "We will request only the information necessary to verify your identity and handle the procedure. If any element is missing, we will notify you in accordance with the applicable legal procedure.",
          },
          {
            es: "Te informaremos la determinación adoptada en un plazo máximo de veinte días hábiles contados desde la recepción de la solicitud correspondiente. Si resulta procedente, la haremos efectiva dentro de los quince días hábiles siguientes a la comunicación de la respuesta. Estos plazos podrán ampliarse una sola vez por un periodo igual cuando las circunstancias lo justifiquen, conforme a la ley.",
            en: "We will inform you of the decision adopted within a maximum of twenty business days from receipt of the corresponding request. If it is granted, we will make it effective within the following fifteen business days after the response is communicated. These periods may be extended once for an equal period when circumstances justify it, in accordance with the law.",
          },
          {
            es: "El ejercicio de los derechos ARCO es gratuito, sin perjuicio de los costos de reproducción, certificación o envío que legalmente procedan. El acceso podrá facilitarse mediante consulta o entrega de una copia electrónica, previa acreditación de identidad.",
            en: "The exercise of ARCO rights is free of charge, without prejudice to legally applicable reproduction, certification, or shipping costs. Access may be provided through consultation or delivery of an electronic copy, after proof of identity.",
          },
          {
            es: "Las solicitudes de revocación o limitación se atenderán por este mismo canal, conforme a la naturaleza de la petición y a las disposiciones aplicables. Si alguna solicitud no procede total o parcialmente, te explicaremos el motivo.",
            en: "Revocation or limitation requests will be handled through this same channel, in accordance with the nature of the request and applicable provisions. If a request is denied in whole or in part, we will explain why.",
          },
          {
            es: "Si consideras que el tratamiento de tus datos o la atención de tu solicitud no se ajustan a la ley, puedes acudir ante la autoridad competente en materia de protección de datos personales.",
            en: "If you consider that the processing of your data or the handling of your request does not comply with the law, you may go before the competent authority in matters of personal data protection.",
          },
        ],
      },
      {
        heading: { es: "MARKETNEXA 10. Información de personas menores de edad", en: "MARKETNEXA 10. Information about minors" },
        paragraphs: [
          {
            es: "No solicitamos datos de personas menores de edad como parte ordinaria del proceso de contratación.",
            en: "We do not request data from minors as a regular part of the engagement process.",
          },
          {
            es: "Si los materiales de un proyecto incluyen información de menores de edad, su tratamiento requerirá las autorizaciones y medidas de protección que correspondan. Evita compartirla antes de que se hayan definido esas condiciones.",
            en: "If the materials of a project include information about minors, their processing will require the corresponding authorizations and protective measures. Avoid sharing it before those conditions have been defined.",
          },
          {
            es: "Cuando detectemos información de menores recibida sin una base jurídica suficiente, adoptaremos las medidas necesarias para detener su uso y, cuando proceda, suprimirla.",
            en: "If we detect information about minors received without a sufficient legal basis, we will take the necessary measures to stop its use and, where appropriate, delete it.",
          },
        ],
      },
      {
        heading: { es: "MARKETNEXA 11. Tus decisiones y el consentimiento", en: "MARKETNEXA 11. Your decisions and consent" },
        paragraphs: [
          {
            es: "Esta política estará disponible para consulta antes de recabar tus datos por los medios correspondientes.",
            en: "This policy will be available for review before we collect your data through the corresponding means.",
          },
          {
            es: "Cuando el tratamiento requiera tu consentimiento, lo obtendremos en la forma exigida por la ley. En particular, los datos financieros o patrimoniales requieren consentimiento expreso, salvo las excepciones legales, y los datos personales sensibles requieren consentimiento expreso y por escrito, salvo los supuestos permitidos por la normativa.",
            en: "When processing requires your consent, we will obtain it in the manner required by law. In particular, financial or asset data require express consent, except for legal exceptions, and sensitive personal data require express written consent, except in the cases permitted by the regulations.",
          },
          {
            es: "La consulta de esta política no constituye una autorización general para cualquier uso de tu información ni sustituye los consentimientos específicos que deban recabarse.",
            en: "Reviewing this policy does not constitute general authorization for any use of your information, nor does it replace the specific consents that must be obtained.",
          },
        ],
      },
      {
        heading: { es: "MARKETNEXA 12. Actualizaciones de esta política", en: "MARKETNEXA 12. Updates to this policy" },
        paragraphs: [
          {
            es: "Publicaremos cualquier modificación en marketnexa.com.mx, dentro de la sección de privacidad, e indicaremos la fecha de actualización.",
            en: "We will publish any changes on marketnexa.com.mx, within the privacy section, and indicate the update date.",
          },
          {
            es: "Si una modificación incorpora finalidades que requieran un nuevo consentimiento o cambia las condiciones de tratamiento de una manera que exija comunicación adicional, te informaremos antes de aplicar esos cambios y recabaremos la autorización correspondiente.",
            en: "If a change introduces purposes requiring new consent or alters the processing conditions in a way that requires additional notice, we will inform you before applying those changes and obtain the corresponding authorization.",
          },
          {
            es: "Esta política se interpreta conforme a la legislación mexicana aplicable al responsable, sin excluir las disposiciones obligatorias que pudieran resultar aplicables por las circunstancias del tratamiento.",
            en: "This policy is interpreted in accordance with the Mexican law applicable to the controller, without excluding the mandatory provisions that may apply due to the circumstances of the processing.",
          },
        ],
      },
    ],
  },
  {
    slug: "terminos-y-condiciones",
    title: { es: "Términos y Condiciones", en: "Terms and Conditions" },
    subtitle: {
      es: "Política de Términos y Condiciones – TECNOSISTEMAS COMPUTACIONALES 2000, S.A. DE C.V. (MARKETNEXA)",
      en: "Terms and Conditions Policy – TECNOSISTEMAS COMPUTACIONALES 2000, S.A. DE C.V. (MARKETNEXA)",
    },
    updated: {
      es: "Fecha de última actualización: 11 de diciembre 2026",
      en: "Last updated: December 11, 2026",
    },
    sections: [
      {
        heading: { es: "MARKETNEXA 1. El estudio detrás de tu proyecto", en: "MARKETNEXA 1. The studio behind your project" },
        paragraphs: [
          {
            es: "TECNOSISTEMAS COMPUTACIONALES 2000, S.A. DE C.V. (RFC: TCD240411RT1) con domicilio en Casa del Obrero Mundial 410, Narvarte Poniente, Benito Juárez, Ciudad de México, Código Postal 03100, es el responsable de ofrecer y prestar los servicios disponibles en marketnexa.com.mx.",
            en: "TECNOSISTEMAS COMPUTACIONALES 2000, S.A. DE C.V. (tax ID: TCD240411RT1), with address at Casa del Obrero Mundial 410, Narvarte Poniente, Benito Juárez, Mexico City, Postal Code 03100, is responsible for offering and providing the services available on marketnexa.com.mx.",
          },
          {
            es: "En esta política, las expresiones “el estudio” y “nosotros” se refieren a TECNOSISTEMAS COMPUTACIONALES 2000, S.A. DE C.V.. Cuando utilizamos “tú”, nos referimos a la persona que solicita o contrata nuestros servicios, por cuenta propia o en representación de una organización.",
            en: "In this policy, the terms “the studio” and “we” refer to TECNOSISTEMAS COMPUTACIONALES 2000, S.A. DE C.V. When we use “you”, we refer to the person who requests or engages our services, on their own behalf or on behalf of an organization.",
          },
          {
            es: "Puedes comunicarte con nosotros a través de:",
            en: "You may contact us through:",
          },
        ],
        bullets: [
          { es: "Correo electrónico: consulta@marketnexa.com.mx", en: "Email: consulta@marketnexa.com.mx" },
          { es: "Teléfono de contacto: (+52) 1 55 5639 4476", en: "Contact phone: (+52) 1 55 5639 4476" },
          {
            es: "Domicilio: Casa del Obrero Mundial 410, Narvarte Poniente, Benito Juárez, Ciudad de México, Código Postal 03100.",
            en: "Address: Casa del Obrero Mundial 410, Narvarte Poniente, Benito Juárez, Mexico City, Postal Code 03100.",
          },
        ],
        paragraphsAfter: [
          {
            es: "Esta política establece las condiciones generales de contratación y se complementa con la descripción del servicio elegido, la propuesta particular que aceptes y nuestra Política de Cancelaciones y Reembolsos. La Política de Privacidad explica, por separado, cómo tratamos tus datos personales.",
            en: "This policy establishes the general terms of engagement and is complemented by the description of the selected service, the specific proposal you accept, and our Cancellation and Refund Policy. The Privacy Policy separately explains how we process your personal data.",
          },
          {
            es: "Ninguna de estas disposiciones limita los derechos irrenunciables que te reconozca la legislación aplicable.",
            en: "None of these provisions limits the non-waivable rights granted to you by applicable law.",
          },
        ],
      },
      {
        heading: { es: "MARKETNEXA 2. Qué hacemos y qué estás contratando", en: "MARKETNEXA 2. What we do and what you are hiring" },
        paragraphs: [
          {
            es: "Somos un estudio de diseño que combina herramientas de inteligencia artificial con dirección creativa humana para desarrollar materiales visuales, contenidos editoriales y recursos de identidad y comunicación de marca.",
            en: "We are a design studio that combines artificial intelligence tools with human creative direction to develop visual materials, editorial content, and brand identity and communication resources.",
          },
          {
            es: "Puedes contratar servicios del catálogo, integrar varios servicios mediante las funciones disponibles en el sitio o solicitar una propuesta a la medida.",
            en: "You may hire services from the catalog, combine several services through the features available on the site, or request a tailored proposal.",
          },
          {
            es: "Cada contratación comprende los entregables, cantidades, formatos, actividades y demás características informadas en la descripción del servicio o en la propuesta aceptada. Las imágenes y los proyectos del portafolio muestran referencias de nuestro trabajo; no sustituyen las especificaciones de tu contratación ni implican que recibirás una reproducción de esas piezas.",
            en: "Each engagement includes the deliverables, quantities, formats, activities, and other characteristics stated in the service description or the accepted proposal. The portfolio images and projects show references of our work; they do not replace the specifications of your engagement or imply that you will receive a reproduction of those pieces.",
          },
          {
            es: "Cuando el alcance no lo incluya expresamente, la preparación de archivos para impresión no comprende su impresión física, producción, distribución o envío. Del mismo modo, el diseño de materiales publicitarios no incluye su publicación, la administración de campañas ni la inversión en medios.",
            en: "Unless expressly included in the scope, preparing files for print does not include their physical printing, production, distribution, or shipping. Likewise, designing advertising materials does not include their publication, campaign management, or media investment.",
          },
          {
            es: "Respetaremos las características y condiciones con las que se haya ofrecido y contratado el servicio, conforme al artículo 7 de la Ley Federal de Protección al Consumidor.",
            en: "We will honor the characteristics and conditions under which the service was offered and engaged, in accordance with Article 7 of the Federal Consumer Protection Law.",
          },
        ],
      },
      {
        heading: { es: "MARKETNEXA 3. Lo que debes conocer antes de confirmar", en: "MARKETNEXA 3. What you should know before confirming" },
        paragraphs: [
          {
            es: "Antes de contratar, tendrás a tu disposición la información necesaria para identificar:",
            en: "Before engaging, you will have the information necessary to identify:",
          },
        ],
        bullets: [
          { es: "El servicio y su alcance.", en: "The service and its scope." },
          { es: "Los entregables y sus formatos.", en: "The deliverables and their formats." },
          { es: "El precio total y la forma de pago.", en: "The total price and the payment method." },
          { es: "Los plazos o el calendario de ejecución.", en: "The deadlines or the execution schedule." },
          { es: "Los materiales y las aprobaciones que necesitamos de tu parte.", en: "The materials and approvals we need from you." },
          { es: "Los ajustes incluidos y las condiciones para solicitar cambios.", en: "The included revisions and the conditions for requesting changes." },
          { es: "Las condiciones de cancelación y reembolso.", en: "The cancellation and refund conditions." },
        ],
        paragraphsAfter: [
          {
            es: "Si alguna característica indispensable no aparece en el catálogo, deberá aclararse y quedar documentada antes de confirmar la contratación. Las condiciones particulares no podrán reducir las características ya ofrecidas, salvo que aceptes expresamente una modificación válida conforme a la ley.",
            en: "If any essential characteristic does not appear in the catalog, it must be clarified and documented before confirming the engagement. The specific conditions may not reduce the characteristics already offered, unless you expressly accept a modification valid under the law.",
          },
          {
            es: "Para contratar por cuenta propia debes tener capacidad legal. Si actúas en nombre de una empresa u otra persona, debes contar con facultades suficientes para hacerlo.",
            en: "To engage on your own behalf, you must have legal capacity. If you act on behalf of a company or another person, you must have sufficient authority to do so.",
          },
        ],
      },
      {
        heading: { es: "MARKETNEXA 4. Cómo se confirma la contratación", en: "MARKETNEXA 4. How the engagement is confirmed" },
        paragraphs: [
          {
            es: "Seleccionar servicios, utilizar el constructor de proyectos o añadir elementos al carrito permite preparar tu solicitud. Esas acciones, por sí solas, no constituyen una autorización de cobro.",
            en: "Selecting services, using the project builder, or adding items to the cart allows you to prepare your request. Those actions, by themselves, do not constitute authorization for a charge.",
          },
          {
            es: "La contratación se formaliza cuando manifiestas tu aceptación mediante el mecanismo habilitado y se cumplen las condiciones de pago previamente informadas. En proyectos a la medida, se atenderá a la propuesta aceptada y a las condiciones expresamente acordadas.",
            en: "The engagement is formalized when you express your acceptance through the enabled mechanism and the previously disclosed payment conditions are met. For tailored projects, the accepted proposal and the expressly agreed conditions will govern.",
          },
          {
            es: "Te proporcionaremos una confirmación o constancia de la operación con información suficiente para identificar lo contratado y el importe correspondiente. Si adviertes una diferencia, puedes comunicarte con nosotros para aclararla.",
            en: "We will provide you with a confirmation or record of the transaction with sufficient information to identify what was engaged and the corresponding amount. If you notice a discrepancy, you may contact us to clarify it.",
          },
          {
            es: "Las aceptaciones, propuestas y comunicaciones intercambiadas por medios electrónicos podrán documentar los acuerdos y valorarse conforme a la legislación aplicable. Nuestros registros no se considerarán prueba única ni impedirán que presentes otros elementos para aclarar una operación.",
            en: "Acceptances, proposals, and communications exchanged electronically may document the agreements and be assessed in accordance with applicable law. Our records will not be considered the sole evidence, nor will they prevent you from presenting other elements to clarify a transaction.",
          },
          {
            es: "No modificaremos unilateralmente un servicio ya contratado ni condicionaremos su cumplimiento a la aceptación de cargos adicionales no autorizados.",
            en: "We will not unilaterally modify a service already engaged, nor will we condition its performance on acceptance of unauthorized additional charges.",
          },
        ],
      },
      {
        heading: { es: "MARKETNEXA 5. Precios claros y pagos autorizados", en: "MARKETNEXA 5. Clear prices and authorized payments" },
        paragraphs: [
          {
            es: "Los precios se expresan en pesos mexicanos, salvo que se informe expresamente otra moneda.",
            en: "Prices are expressed in Mexican pesos, unless another currency is expressly disclosed.",
          },
          {
            es: "El monto total a pagar deberá mostrarse de forma notoria y visible e incluir el IVA y cualquier otro cargo obligatorio aplicable. Podremos desglosar el subtotal y los impuestos para facilitar su consulta, sin sustituir la presentación del precio total ni agregar cargos inesperados al concluir la compra, conforme a los artículos 7 Bis y 76 Bis de la Ley Federal de Protección al Consumidor.",
            en: "The total amount payable must be shown prominently and visibly and include VAT and any other applicable mandatory charges. We may break down the subtotal and taxes to facilitate consultation, without replacing the display of the total price or adding unexpected charges at the conclusion of the purchase, in accordance with Articles 7 Bis and 76 Bis of the Federal Consumer Protection Law.",
          },
          {
            es: "Las estimaciones del constructor de proyectos corresponden a los servicios y opciones seleccionados. Cualquier actividad adicional deberá explicarse y contar con tu autorización antes de generar un cobro.",
            en: "The project builder estimates correspond to the selected services and options. Any additional activity must be explained and authorized by you before generating a charge.",
          },
          {
            es: "El pago de nuestros servicios se realiza exclusivamente mediante tarjeta de crédito o débito, a través del mecanismo habilitado en marketnexa.com.mx. El cargo deberá corresponder al importe total informado y autorizado al confirmar la contratación. No aceptamos otros medios de pago.",
            en: "Payment for our services is made exclusively by credit or debit card, through the mechanism enabled on marketnexa.com.mx. The charge must correspond to the total amount disclosed and authorized when confirming the engagement. We do not accept other payment methods.",
          },
          {
            es: "Si necesitas factura, podrás solicitarla a través de consulta@marketnexa.com.mx, proporcionando los datos fiscales necesarios. Su emisión y cualquier corrección se realizarán conforme a las disposiciones fiscales aplicables.",
            en: "If you need an invoice, you may request it through consulta@marketnexa.com.mx, providing the necessary tax information. Its issuance and any correction will be made in accordance with applicable tax provisions.",
          },
        ],
      },
      {
        heading: { es: "MARKETNEXA 6. Cómo comienza y avanza tu proyecto", en: "MARKETNEXA 6. How your project begins and progresses" },
        paragraphs: [
          {
            es: "El desarrollo del proyecto requiere coordinación entre tú y el estudio. Te indicaremos qué información, materiales o decisiones necesitamos para comenzar y continuar con el trabajo.",
            en: "Project development requires coordination between you and the studio. We will tell you what information, materials, or decisions we need to begin and continue the work.",
          },
          {
            es: "Según el servicio, podremos solicitar referencias visuales, información de la marca, textos, logotipos, imágenes, objetivos de comunicación o características del público al que te diriges.",
            en: "Depending on the service, we may request visual references, brand information, texts, logos, images, communication objectives, or characteristics of the audience you are targeting.",
          },
          {
            es: "Te corresponde entregar información suficiente y revisar que las instrucciones y los materiales proporcionados sean correctos. A nosotros nos corresponde utilizarlos conforme al alcance contratado, comunicar dudas relevantes y desarrollar el servicio con la diligencia profesional correspondiente.",
            en: "It is your responsibility to provide sufficient information and to verify that the instructions and materials provided are correct. It is our responsibility to use them in accordance with the contracted scope, communicate relevant questions, and develop the service with the corresponding professional diligence.",
          },
          {
            es: "Los plazos se contarán conforme a las condiciones informadas y aceptadas. Si su inicio depende de un pago, de la entrega de materiales o de una aprobación, esa condición deberá quedar clara desde la contratación.",
            en: "Deadlines will be counted in accordance with the disclosed and accepted conditions. If their start depends on a payment, the delivery of materials, or an approval, that condition must be clear from the time of engagement.",
          },
          {
            es: "Si falta información indispensable, te lo comunicaremos y explicaremos su efecto en el calendario. Una pausa por esta causa no implica la pérdida automática de tu pago ni nos permite cerrar el proyecto sin aviso.",
            en: "If essential information is missing, we will inform you and explain its effect on the schedule. A pause for this reason does not imply the automatic loss of your payment, nor does it allow us to close the project without notice.",
          },
        ],
      },
      {
        heading: { es: "MARKETNEXA 7. Propuestas, comentarios y cambios de alcance", en: "MARKETNEXA 7. Proposals, feedback, and scope changes" },
        paragraphs: [
          {
            es: "Las propuestas se desarrollan a partir del servicio contratado y de las instrucciones acordadas.",
            en: "Proposals are developed from the engaged service and the agreed instructions.",
          },
          {
            es: "Podrás solicitar los ajustes incluidos en tu contratación. Para facilitar el proceso, te pediremos comentarios claros y, cuando sea posible, concentrados en una misma comunicación.",
            en: "You may request the revisions included in your engagement. To facilitate the process, we will ask for clear feedback and, when possible, concentrated in a single communication.",
          },
          {
            es: "Corregir una entrega que no cumple lo acordado no se considerará, por sí mismo, un servicio adicional ni consumirá los ajustes destinados a cambios de preferencia.",
            en: "Correcting a delivery that does not comply with what was agreed will not, by itself, be considered an additional service, nor will it consume the revisions intended for preference changes.",
          },
          {
            es: "Si solicitas nuevas piezas, formatos, contenidos o una dirección creativa distinta que exceda el alcance original, te explicaremos qué cambia, si existe un costo adicional y cómo se modifica el calendario. No realizaremos cobros por ampliaciones sin tu autorización.",
            en: "If you request new pieces, formats, contents, or a different creative direction that exceeds the original scope, we will explain what changes, whether there is an additional cost, and how the schedule is modified. We will not charge for expansions without your authorization.",
          },
          {
            es: "Tu aprobación de una etapa permite avanzar conforme a lo acordado, pero no implica una renuncia a reclamar incumplimientos o defectos que legalmente procedan. La falta de respuesta no se interpretará automáticamente como aceptación definitiva ni como abandono del proyecto.",
            en: "Your approval of a stage allows progress in accordance with what was agreed, but does not imply a waiver of the right to claim breaches or defects that legally apply. Lack of response will not automatically be interpreted as final acceptance or as abandonment of the project.",
          },
        ],
      },
      {
        heading: { es: "MARKETNEXA 8. Inteligencia artificial con dirección humana", en: "MARKETNEXA 8. Artificial intelligence with human direction" },
        paragraphs: [
          {
            es: "La inteligencia artificial forma parte de nuestras herramientas de producción. Su intervención se acompaña de selección, revisión y refinamiento humano, de acuerdo con la naturaleza del servicio.",
            en: "Artificial intelligence is part of our production tools. Its involvement is accompanied by human selection, review, and refinement, in accordance with the nature of the service.",
          },
          {
            es: "Revisaremos los materiales antes de entregarlos y atenderemos las inconsistencias que impidan cumplir las características contratadas. El uso de herramientas automatizadas no elimina nuestra responsabilidad por el servicio ofrecido.",
            en: "We will review the materials before delivering them and address any inconsistencies that prevent compliance with the contracted characteristics. The use of automated tools does not eliminate our responsibility for the service offered.",
          },
          {
            es: "Cuando el proyecto incluya investigación o redacción, el nivel de desarrollo y verificación deberá corresponder al alcance contratado. Si el contenido requiere validación especializada, por ejemplo, jurídica, médica, financiera o técnica, se deberá definir esa necesidad antes de su publicación.",
            en: "When the project includes research or writing, the level of development and verification must correspond to the contracted scope. If the content requires specialized validation, for example legal, medical, financial, or technical, that need must be defined before its publication.",
          },
          {
            es: "No prometemos resultados comerciales específicos, como un número determinado de ventas, registros, interacciones o posicionamiento, salvo que exista un compromiso expreso y verificable. Esto no limita nuestra obligación de entregar el trabajo con las características y la calidad acordadas.",
            en: "We do not promise specific commercial results, such as a specific number of sales, registrations, interactions, or positioning, unless there is an express and verifiable commitment. This does not limit our obligation to deliver the work with the agreed characteristics and quality.",
          },
          {
            es: "El uso de materiales que contengan datos personales se sujetará también a nuestra Política de Privacidad.",
            en: "The use of materials containing personal data will also be subject to our Privacy Policy.",
          },
        ],
      },
      {
        heading: { es: "MARKETNEXA 9. Entregas y revisión de archivos", en: "MARKETNEXA 9. Deliveries and file review" },
        paragraphs: [
          {
            es: "La entrega se realizará por los medios digitales acordados y dentro de los plazos informados para el proyecto.",
            en: "Delivery will be made through the agreed digital means and within the deadlines disclosed for the project.",
          },
          {
            es: "Los formatos y archivos incluidos serán los señalados en la descripción del servicio o en la propuesta aceptada. Los archivos editables, archivos fuente y recursos de trabajo se entregarán cuando formen parte del alcance contratado.",
            en: "The formats and files included will be those indicated in the service description or the accepted proposal. Editable files, source files, and working resources will be delivered when they are part of the contracted scope.",
          },
          {
            es: "Si utilizamos un enlace con disponibilidad limitada para la descarga, te informaremos su vigencia y las condiciones para obtener los archivos.",
            en: "If we use a link with limited availability for downloading, we will inform you of its validity and the conditions for obtaining the files.",
          },
          {
            es: "Antes de publicar, imprimir o distribuir los materiales, te pedimos revisar nombres, cifras, datos de contacto, textos y demás información vinculada con tu negocio. Esta revisión permite detectar oportunamente correcciones, pero no traslada a tu cargo los errores que sean atribuibles al estudio.",
            en: "Before publishing, printing, or distributing the materials, we ask you to review names, figures, contact details, texts, and other information related to your business. This review allows corrections to be detected in time, but does not transfer to you the errors attributable to the studio.",
          },
          {
            es: "Si un archivo no abre, está incompleto o no corresponde a lo contratado, comunícalo a consulta@marketnexa.com.mx para que revisemos la situación y adoptemos la solución correspondiente.",
            en: "If a file does not open, is incomplete, or does not correspond to what was engaged, notify consulta@marketnexa.com.mx so that we can review the situation and adopt the corresponding solution.",
          },
          {
            es: "Las variaciones normales entre pantallas, perfiles de color, materiales y procesos de impresión se evaluarán conforme a las especificaciones acordadas; no se utilizarán como una exclusión general de responsabilidad.",
            en: "Normal variations between screens, color profiles, materials, and printing processes will be evaluated in accordance with the agreed specifications; they will not be used as a general exclusion of liability.",
          },
        ],
      },
      {
        heading: { es: "MARKETNEXA 10. Derechos sobre los materiales", en: "MARKETNEXA 10. Rights over the materials" },
        paragraphs: [
          {
            es: "Los derechos sobre los entregables se determinarán conforme a la legislación aplicable, a la naturaleza de cada elemento y a las condiciones particulares del proyecto.",
            en: "Rights over the deliverables will be determined in accordance with applicable law, the nature of each element, and the specific conditions of the project.",
          },
          {
            es: "Cuando se trate de obras realizadas por encargo, se aplicarán las reglas correspondientes de la Ley Federal del Derecho de Autor. Cualquier pacto distinto, licencia o transmisión de derechos deberá documentarse con el alcance y las formalidades exigibles. Los derechos morales que legalmente correspondan a las personas autoras se respetarán en todo momento.",
            en: "In the case of commissioned works, the corresponding rules of the Federal Copyright Law will apply. Any different agreement, license, or transfer of rights must be documented with the required scope and formalities. The moral rights that legally correspond to the authors will be respected at all times.",
          },
          {
            es: "Los recursos preexistentes o de terceros, como tipografías, fotografías, plantillas o componentes gráficos, podrán estar sujetos a licencias propias. Antes de incorporar elementos que impliquen restricciones relevantes, pagos adicionales o licencias a tu cargo, te informaremos para que puedas decidir.",
            en: "Pre-existing or third-party resources, such as fonts, photographs, templates, or graphic components, may be subject to their own licenses. Before incorporating elements that involve relevant restrictions, additional payments, or licenses at your expense, we will inform you so that you can decide.",
          },
          {
            es: "No se entenderán incluidos elementos que no podamos transmitir legalmente. Tampoco ofreceremos exclusividad sobre recursos que, por su naturaleza o licencia, sean de uso no exclusivo.",
            en: "Elements that we cannot legally transfer will not be understood as included. Nor will we offer exclusivity over resources that, by their nature or license, are for non-exclusive use.",
          },
          {
            es: "En los materiales producidos con inteligencia artificial, la posibilidad de obtener protección, exclusividad o registro dependerá de la intervención humana, del recurso utilizado y de las reglas aplicables. No garantizamos que un resultado generado automáticamente sea registrable ni que puedan otorgarse derechos exclusivos sobre todos sus componentes; la legislación autoral reconoce como autor a la persona física que crea una obra. Lo anterior no reduce ningún compromiso expreso de exclusividad ni nos libera de respetar los derechos de terceros.",
            en: "In materials produced with artificial intelligence, the possibility of obtaining protection, exclusivity, or registration will depend on human involvement, the resource used, and the applicable rules. We do not guarantee that an automatically generated result is registrable or that exclusive rights may be granted over all its components; copyright law recognizes the natural person who creates a work as the author. The foregoing does not reduce any express commitment of exclusivity, nor does it release us from respecting the rights of third parties.",
          },
          {
            es: "El diseño de una identidad no incluye por sí mismo búsquedas de disponibilidad, dictámenes jurídicos o trámites de registro de marca. Si requieres esas gestiones, deberán contratarse expresamente con el alcance correspondiente.",
            en: "The design of an identity does not by itself include availability searches, legal opinions, or trademark registration procedures. If you require those services, they must be expressly engaged with the corresponding scope.",
          },
        ],
      },
      {
        heading: { es: "MARKETNEXA 11. Lo que compartes con el estudio", en: "MARKETNEXA 11. What you share with the studio" },
        paragraphs: [
          {
            es: "Al entregarnos textos, fotografías, marcas, imágenes u otros contenidos, debes contar con los derechos, permisos o autorizaciones necesarios para utilizarlos en el proyecto.",
            en: "When you provide us with texts, photographs, trademarks, images, or other content, you must have the rights, permissions, or authorizations necessary to use them in the project.",
          },
          {
            es: "Nos autorizas a realizar únicamente los usos necesarios para prestar el servicio, sujetos a las condiciones de confidencialidad, privacidad y propiedad intelectual aplicables. Esta autorización no permite vender tus materiales ni utilizarlos en proyectos ajenos.",
            en: "You authorize us to carry out only the uses necessary to provide the service, subject to the applicable confidentiality, privacy, and intellectual property conditions. This authorization does not permit the sale of your materials or their use in third-party projects.",
          },
          {
            es: "No incorporaremos materiales identificables de tu proyecto a nuestro portafolio, publicidad o casos de estudio sin la autorización correspondiente.",
            en: "We will not incorporate identifiable materials from your project into our portfolio, advertising, or case studies without the corresponding authorization.",
          },
          {
            es: "Podremos solicitar aclaraciones o detener el uso de un material cuando existan motivos razonables para considerar que vulnera derechos o que su utilización es ilícita. Te comunicaremos la situación para buscar una alternativa válida, sin trasladarte responsabilidades por actos que sean atribuibles al estudio.",
            en: "We may request clarifications or stop the use of a material when there are reasonable grounds to consider that it infringes rights or that its use is unlawful. We will inform you of the situation in order to seek a valid alternative, without transferring to you responsibility for acts attributable to the studio.",
          },
        ],
      },
      {
        heading: { es: "MARKETNEXA 12. Uso responsable del sitio y de los servicios", en: "MARKETNEXA 12. Responsible use of the site and services" },
        paragraphs: [
          {
            es: "No está permitido:",
            en: "The following is not permitted:",
          },
        ],
        bullets: [
          { es: "Suplantar identidades o proporcionar información falsa para contratar.", en: "Impersonating identities or providing false information in order to engage services." },
          { es: "Solicitar contenidos ilícitos o que vulneren derechos de terceros.", en: "Requesting unlawful content or content that infringes the rights of third parties." },
          { es: "Utilizar el servicio para fraudes, engaños o actividades prohibidas.", en: "Using the service for fraud, deception, or prohibited activities." },
          { es: "Interferir con la seguridad o el funcionamiento del sitio.", en: "Interfering with the security or operation of the site." },
          { es: "Acceder sin autorización a información, archivos o sistemas.", en: "Accessing information, files, or systems without authorization." },
          { es: "Reproducir o explotar contenidos del sitio sin contar con los derechos o permisos correspondientes.", en: "Reproducing or exploiting site content without the corresponding rights or permissions." },
        ],
        paragraphsAfter: [
          {
            es: "Cualquier medida de restricción deberá responder a una causa objetiva y ser proporcional a la situación. Si afecta un servicio pagado, te informaremos sus consecuencias y resolveremos las cantidades pendientes conforme al contrato y a la ley, sin retenciones automáticas como sanción.",
            en: "Any restriction measure must respond to an objective cause and be proportionate to the situation. If it affects a paid service, we will inform you of its consequences and resolve the pending amounts in accordance with the contract and the law, without automatic retentions as a penalty.",
          },
        ],
      },
      {
        heading: { es: "MARKETNEXA 13. Cancelaciones, reembolsos y atención de inconformidades", en: "MARKETNEXA 13. Cancellations, refunds, and complaint handling" },
        paragraphs: [
          {
            es: "Las solicitudes se atenderán conforme a nuestra Política de Cancelaciones y Reembolsos y a las disposiciones legales aplicables.",
            en: "Requests will be handled in accordance with our Cancellation and Refund Policy and applicable legal provisions.",
          },
          {
            es: "Como criterio comercial, no ofrecemos reembolsos parciales: cuando proceda el reembolso de la contratación objeto de la solicitud, será total; cuando no proceda, explicaremos el motivo. Este criterio no limita devoluciones de cantidades cobradas indebidamente, bonificaciones, compensaciones u otros derechos que resulten obligatorios conforme a la ley.",
            en: "As a commercial criterion, we do not offer partial refunds: when a refund applies to the engagement subject to the request, it will be total; when it does not apply, we will explain the reason. This criterion does not limit refunds of amounts improperly charged, credits, compensation, or other rights that are mandatory under the law.",
          },
          {
            es: "El inicio del trabajo o la entrega de un archivo no constituyen, por sí solos, una renuncia a tus derechos ni una causa automática para rechazar cualquier reclamación. También se respetará el derecho de revocación cuando resulte aplicable conforme al artículo 56 de la Ley Federal de Protección al Consumidor.",
            en: "The start of work or the delivery of a file does not, by itself, constitute a waiver of your rights or an automatic cause for rejecting any claim. The right of revocation will also be respected when applicable in accordance with Article 56 of the Federal Consumer Protection Law.",
          },
          {
            es: "Si el servicio presenta deficiencias o no se presta por causas imputables al estudio, se atenderán los remedios y, en su caso, las bonificaciones o compensaciones legalmente procedentes, conforme a los artículos 92 Bis y 92 Ter de esa ley.",
            en: "If the service has deficiencies or is not provided for causes attributable to the studio, the legally applicable remedies and, where appropriate, credits or compensation will be addressed, in accordance with Articles 92 Bis and 92 Ter of that law.",
          },
          {
            es: "Para solicitar atención, escribe a consulta@marketnexa.com.mx e indica la referencia de tu contratación, la situación y la solución que solicitas. No condicionaremos el ejercicio de tus derechos a requisitos innecesarios ni a renuncias.",
            en: "To request assistance, write to consulta@marketnexa.com.mx and indicate your engagement reference, the situation, and the solution you request. We will not condition the exercise of your rights on unnecessary requirements or waivers.",
          },
        ],
      },
      {
        heading: { es: "MARKETNEXA 14. Servicios continuos y cobros recurrentes", en: "MARKETNEXA 14. Ongoing services and recurring charges" },
        paragraphs: [
          {
            es: "La contratación de un servicio de producción continua no implica, por sí misma, que autorices cargos recurrentes o renovaciones automáticas.",
            en: "Engaging an ongoing production service does not, by itself, imply that you authorize recurring charges or automatic renewals.",
          },
          {
            es: "Si se ofrece una modalidad de ese tipo, antes de contratar deberemos informar su periodicidad, importe, duración, condiciones de renovación y mecanismo de cancelación, así como obtener tu consentimiento expreso e informado.",
            en: "If such a modality is offered, before engaging we must inform you of its frequency, amount, duration, renewal conditions, and cancellation mechanism, as well as obtain your express and informed consent.",
          },
          {
            es: "Se habilitará un mecanismo de cancelación inmediata de la suscripción o membresía, sin obstáculos injustificados, y se cumplirán las obligaciones de aviso y consentimiento que correspondan para las renovaciones automáticas, conforme al artículo 76 Bis de la Ley Federal de Protección al Consumidor.",
            en: "A mechanism for immediate cancellation of the subscription or membership will be enabled, without unjustified obstacles, and the applicable notice and consent obligations for automatic renewals will be fulfilled, in accordance with Article 76 Bis of the Federal Consumer Protection Law.",
          },
        ],
      },
      {
        heading: { es: "MARKETNEXA 15. Si ocurre un imprevisto", en: "MARKETNEXA 15. If an unforeseen event occurs" },
        paragraphs: [
          {
            es: "Si surge una circunstancia que afecte el calendario o la posibilidad de cumplir, te lo comunicaremos y propondremos una alternativa razonable.",
            en: "If a circumstance arises that affects the schedule or the ability to perform, we will inform you and propose a reasonable alternative.",
          },
          {
            es: "El caso fortuito o la fuerza mayor se evaluarán conforme a sus requisitos legales. No toda falla de internet, de una herramienta de inteligencia artificial o de un proveedor externo constituye automáticamente una causa de exención.",
            en: "Fortuitous events or force majeure will be assessed in accordance with their legal requirements. Not every internet failure, artificial intelligence tool failure, or external provider failure automatically constitutes a cause for exemption.",
          },
          {
            es: "Cuando exista una imposibilidad real de continuar, se determinarán las consecuencias conforme a la legislación y a la Política de Cancelaciones y Reembolsos. No sustituiremos unilateralmente un reembolso legalmente procedente por saldo a favor o por otro servicio.",
            en: "When there is a real impossibility of continuing, the consequences will be determined in accordance with the law and the Cancellation and Refund Policy. We will not unilaterally replace a legally applicable refund with store credit or another service.",
          },
        ],
      },
      {
        heading: { es: "MARKETNEXA 16. Responsabilidad y solución de diferencias", en: "MARKETNEXA 16. Liability and dispute resolution" },
        paragraphs: [
          {
            es: "Respondemos por el cumplimiento de las obligaciones que nos corresponden y por los actos que legalmente nos sean atribuibles. No se considerará que aceptas riesgos ilimitados por contratar un servicio asistido por inteligencia artificial. Tampoco se excluye de manera general nuestra responsabilidad por la participación de proveedores o herramientas externas.",
            en: "We are responsible for the fulfillment of the obligations that correspond to us and for acts legally attributable to us. It will not be considered that you accept unlimited risks by engaging a service assisted by artificial intelligence. Nor is our responsibility generally excluded due to the participation of external providers or tools.",
          },
          {
            es: "Si surge una diferencia, puedes comunicarte con nosotros para buscar una solución directa. Este canal es una opción de atención y no un requisito para acudir ante la Procuraduría Federal del Consumidor u otra autoridad competente.",
            en: "If a dispute arises, you may contact us to seek a direct solution. This channel is a support option and not a requirement to go before the Federal Consumer Protection Agency or another competent authority.",
          },
          {
            es: "La interpretación y el cumplimiento de esta política se sujetan a las leyes mexicanas y a los tribunales que resulten competentes conforme a ellas, sin perjuicio de la competencia de la PROFECO ni de los derechos de jurisdicción que legalmente te correspondan.",
            en: "The interpretation and performance of this policy are subject to Mexican laws and to the courts that are competent in accordance with them, without prejudice to PROFECO's jurisdiction or the venue rights that legally correspond to you.",
          },
        ],
      },
      {
        heading: { es: "MARKETNEXA 17. Cambios a esta política", en: "MARKETNEXA 17. Changes to this policy" },
        paragraphs: [
          {
            es: "Las actualizaciones se publicarán en marketnexa.com.mx con su fecha correspondiente.",
            en: "Updates will be published on marketnexa.com.mx with their corresponding date.",
          },
          {
            es: "Cada contratación se regirá por las condiciones vigentes y aceptadas al momento de formalizarla. Las modificaciones posteriores no reducirán retroactivamente tus derechos ni cambiarán el precio, el alcance o los plazos de un proyecto en curso sin un acuerdo válido.",
            en: "Each engagement will be governed by the conditions in force and accepted at the time it is formalized. Subsequent modifications will not retroactively reduce your rights or change the price, scope, or deadlines of an ongoing project without a valid agreement.",
          },
          {
            es: "Si alguna disposición resulta inválida o inaplicable, las demás conservarán sus efectos en la medida legalmente posible. Cualquier interpretación deberá respetar los derechos del consumidor y las disposiciones obligatorias aplicables.",
            en: "If any provision is invalid or unenforceable, the others will retain their effects to the extent legally possible. Any interpretation must respect consumer rights and applicable mandatory provisions.",
          },
        ],
      },
    ],
  },
  {
    slug: "politica-de-reembolsos",
    title: { es: "Política de Cancelaciones y Reembolsos", en: "Cancellation and Refund Policy" },
    subtitle: {
      es: "Política de Cancelaciones y Reembolsos – TECNOSISTEMAS COMPUTACIONALES 2000, S.A. DE C.V. (MARKETNEXA)",
      en: "Cancellation and Refund Policy – TECNOSISTEMAS COMPUTACIONALES 2000, S.A. DE C.V. (MARKETNEXA)",
    },
    updated: {
      es: "Fecha de última actualización: 23 de noviembre 2026",
      en: "Last updated: November 23, 2026",
    },
    sections: [
      {
        heading: { es: "MARKETNEXA 1. Si tu proyecto necesita cambiar de rumbo", en: "MARKETNEXA 1. If your project needs a change of course" },
        paragraphs: [
          {
            es: "En MARKETNEXA buscamos que cada contratación tenga un alcance claro y una solución adecuada cuando algo no sale conforme a lo acordado. Esta política explica cómo solicitar una cancelación, cuándo puede proceder un reembolso y cómo atendemos las inconformidades relacionadas con nuestros servicios de diseño.",
            en: "At MARKETNEXA we seek for every engagement to have a clear scope and an appropriate solution when something does not go as agreed. This policy explains how to request a cancellation, when a refund may apply, and how we handle complaints related to our design services.",
          },
          {
            es: "Puedes contactarnos en:",
            en: "You may contact us at:",
          },
        ],
        bullets: [
          { es: "Correo electrónico: consulta@marketnexa.com.mx", en: "Email: consulta@marketnexa.com.mx" },
          { es: "Teléfono de contacto: (+52) 1 55 5639 4476", en: "Contact phone: (+52) 1 55 5639 4476" },
          {
            es: "Domicilio: Casa del Obrero Mundial 410, Narvarte Poniente, Benito Juárez, Ciudad de México, Código Postal 03100.",
            en: "Address: Casa del Obrero Mundial 410, Narvarte Poniente, Benito Juárez, Mexico City, Postal Code 03100.",
          },
        ],
        paragraphsAfter: [
          {
            es: "Esta política se complementa con la Política de Términos y Condiciones y con las características de tu contratación. Su aplicación se sujetará a la legislación mexicana y a las buenas prácticas comerciales, sin limitar los derechos que legalmente te correspondan.",
            en: "This policy is complemented by the Terms and Conditions Policy and by the characteristics of your engagement. Its application will be subject to Mexican law and good commercial practices, without limiting the rights that legally correspond to you.",
          },
        ],
      },
      {
        heading: { es: "MARKETNEXA 2. Nuestro criterio sobre los reembolsos", en: "MARKETNEXA 2. Our approach to refunds" },
        paragraphs: [
          {
            es: "Como política comercial, manejamos dos resultados: el reembolso total de la contratación objeto de la solicitud o la improcedencia del reembolso. No ofrecemos reembolsos parciales calculados según horas trabajadas, porcentajes de avance o etapas del proceso.",
            en: "As a commercial policy, we handle two outcomes: the full refund of the engagement subject to the request or the denial of the refund. We do not offer partial refunds calculated based on hours worked, progress percentages, or stages of the process.",
          },
          {
            es: "La decisión no queda a la libre discreción del estudio. Revisaremos el motivo de la solicitud, las condiciones ofrecidas, los acuerdos documentados, el estado real del servicio y los derechos que resulten aplicables.",
            en: "The decision is not left to the free discretion of the studio. We will review the reason for the request, the conditions offered, the documented agreements, the actual status of the service, and the rights that apply.",
          },
          {
            es: "Cuando proceda un reembolso total, comprenderá el importe efectivamente pagado por la contratación correspondiente, incluidos los impuestos cobrados. No descontaremos comisiones de procesamiento ni cargos administrativos por tramitarlo.",
            en: "When a full refund applies, it will cover the amount actually paid for the corresponding engagement, including the taxes charged. We will not deduct processing fees or administrative charges for handling it.",
          },
          {
            es: "Este criterio comercial no excluye la devolución de cobros indebidos ni las restituciones, bonificaciones, compensaciones u otras soluciones que sean obligatorias conforme a la ley. Si una disposición exige una solución distinta, se aplicará esa disposición.",
            en: "This commercial criterion does not exclude the refund of improper charges or the restitutions, credits, compensation, or other solutions that are mandatory under the law. If a provision requires a different solution, that provision will apply.",
          },
        ],
      },
      {
        heading: { es: "MARKETNEXA 3. Si decides cancelar antes de comenzar", en: "MARKETNEXA 3. If you decide to cancel before starting" },
        paragraphs: [
          {
            es: "Puedes solicitar la cancelación desde que se confirma tu contratación. Si aún no has realizado el pago, no habrá una cantidad que reembolsar.",
            en: "You may request cancellation from the time your engagement is confirmed. If you have not yet made the payment, there will be no amount to refund.",
          },
          {
            es: "Si el pago ya se realizó, revisaremos si el servicio ha comenzado efectivamente, las condiciones informadas antes de contratar y la existencia de un derecho legal de revocación. La sola recepción del pago o la asignación interna del proyecto no bastan para considerar que el servicio ya fue prestado.",
            en: "If the payment has already been made, we will review whether the service has effectively begun, the conditions disclosed before engaging, and the existence of a legal right of revocation. The mere receipt of payment or the internal assignment of the project is not sufficient to consider that the service has already been provided.",
          },
          {
            es: "Cuando corresponda el derecho de revocación previsto en el artículo 56 de la Ley Federal de Protección al Consumidor, podrás ejercerlo sin responsabilidad dentro del plazo legal de cinco días hábiles contado conforme a ese artículo. En servicios, ese supuesto no es aplicable cuando la fecha de prestación se encuentre a diez días hábiles o menos de la fecha de la orden de compra. Esta excepción no elimina los derechos por incumplimiento ni otros que resulten aplicables.",
            en: "When the right of revocation provided in Article 56 of the Federal Consumer Protection Law applies, you may exercise it without liability within the legal period of five business days counted in accordance with that article. For services, this assumption does not apply when the performance date is ten business days or less from the date of the purchase order. This exception does not eliminate the rights for non-performance or others that may apply.",
          },
          {
            es: "Fuera de los supuestos legales de revocación, la solicitud se resolverá conforme a las condiciones válidamente informadas y a las circunstancias documentadas del caso.",
            en: "Outside the legal cases of revocation, the request will be resolved in accordance with the validly disclosed conditions and the documented circumstances of the case.",
          },
        ],
      },
      {
        heading: { es: "MARKETNEXA 4. Si el trabajo ya está en desarrollo", en: "MARKETNEXA 4. If the work is already in development" },
        paragraphs: [
          {
            es: "El inicio del proceso creativo no significa que cualquier cancelación deba rechazarse, pero tampoco genera automáticamente el derecho a recuperar el pago por un cambio de decisión.",
            en: "The start of the creative process does not mean that any cancellation must be rejected, but it does not automatically generate the right to recover the payment due to a change of decision either.",
          },
          {
            es: "Para resolver la solicitud distinguiremos entre:",
            en: "To resolve the request, we will distinguish between:",
          },
        ],
        bullets: [
          { es: "Un cambio de preferencia, de estrategia o de necesidades de tu parte.", en: "A change of preference, strategy, or needs on your part." },
          { es: "Una petición de modificar el alcance originalmente contratado.", en: "A request to modify the originally engaged scope." },
          { es: "Un retraso o incumplimiento atribuible al estudio.", en: "A delay or non-performance attributable to the studio." },
          { es: "Una circunstancia que impida continuar con el servicio.", en: "A circumstance that prevents continuing with the service." },
        ],
        paragraphsAfter: [
          {
            es: "No realizaremos descuentos por avance para ofrecerte un reembolso parcial como alternativa comercial. Te comunicaremos si procede el reembolso total o por qué no procede, sin perjuicio de la solución que exija la ley.",
            en: "We will not make progress discounts to offer you a partial refund as a commercial alternative. We will inform you whether the full refund applies or why it does not apply, without prejudice to the solution required by law.",
          },
          {
            es: "Si faltan materiales, instrucciones o aprobaciones de tu parte, te informaremos qué necesitamos y cómo afecta al calendario. La falta de respuesta no implica la pérdida automática del pago ni nos permite dar por cumplido un servicio que no se ha prestado.",
            en: "If materials, instructions, or approvals on your part are missing, we will inform you what we need and how it affects the schedule. The lack of response does not imply the automatic loss of the payment, nor does it allow us to consider a service that has not been provided as fulfilled.",
          },
        ],
      },
      {
        heading: { es: "MARKETNEXA 5. Cuando lo entregado no corresponde a lo contratado", en: "MARKETNEXA 5. When what was delivered does not correspond to what was engaged" },
        paragraphs: [
          {
            es: "Si recibes archivos incompletos, materiales con errores atribuibles al estudio o una entrega que no reúne las características acordadas, comunícanos la situación para revisarla.",
            en: "If you receive incomplete files, materials with errors attributable to the studio, or a delivery that does not meet the agreed characteristics, notify us of the situation so that we can review it.",
          },
          {
            es: "Según la naturaleza del problema y los derechos aplicables, podrá corresponder corregir, completar o volver a prestar el servicio, o realizar el reembolso procedente. No te obligaremos a aceptar una corrección como única solución cuando la ley te reconozca otra opción.",
            en: "Depending on the nature of the problem and the applicable rights, it may be appropriate to correct, complete, or re-perform the service, or to make the applicable refund. We will not force you to accept a correction as the only solution when the law recognizes another option for you.",
          },
          {
            es: "Los ajustes necesarios para cumplir lo originalmente contratado no se tratarán como una ampliación de alcance ni generarán cargos adicionales.",
            en: "The adjustments necessary to comply with what was originally engaged will not be treated as a scope expansion, nor will they generate additional charges.",
          },
          {
            es: "El uso de inteligencia artificial no constituye una justificación para entregar materiales deficientes o distintos de lo ofrecido. Tampoco la descarga de un archivo o la aprobación de una etapa eliminan, por sí mismas, el derecho a reclamar un incumplimiento.",
            en: "The use of artificial intelligence does not constitute a justification for delivering deficient materials or materials different from what was offered. Nor does the download of a file or the approval of a stage, by themselves, eliminate the right to claim non-performance.",
          },
        ],
      },
      {
        heading: { es: "MARKETNEXA 6. Cuándo puede no proceder un reembolso", en: "MARKETNEXA 6. When a refund may not apply" },
        paragraphs: [
          {
            es: "Podrá no proceder el reembolso cuando el servicio se haya prestado conforme a lo contratado y la solicitud se base únicamente en:",
            en: "A refund may not apply when the service has been provided in accordance with what was engaged and the request is based solely on:",
          },
        ],
        bullets: [
          { es: "Un cambio posterior de opinión, estrategia o necesidades.", en: "A later change of opinion, strategy, or needs." },
          { es: "La decisión de no utilizar los materiales, sin que exista un incumplimiento del estudio.", en: "The decision not to use the materials, without any non-performance by the studio." },
          { es: "La solicitud de piezas, formatos o actividades que no estaban incluidos.", en: "The request for pieces, formats, or activities that were not included." },
          { es: "La falta de resultados comerciales que no fueron expresamente garantizados.", en: "The lack of commercial results that were not expressly guaranteed." },
          { es: "Diferencias de gusto que no impliquen una desviación respecto de las instrucciones y características acordadas.", en: "Differences of taste that do not imply a deviation from the agreed instructions and characteristics." },
        ],
        paragraphsAfter: [
          {
            es: "Estas circunstancias se revisarán individualmente. No bastará con afirmar que un servicio es “personalizado”, “digital” o “generado con inteligencia artificial” para rechazar una solicitud.",
            en: "These circumstances will be reviewed individually. It will not be sufficient to state that a service is “customized”, “digital”, or “generated with artificial intelligence” in order to reject a request.",
          },
          {
            es: "Cualquier negativa deberá explicar sus motivos y respetar los derechos de revocación, reclamación y demás derechos que sean aplicables.",
            en: "Any denial must explain its reasons and respect the rights of revocation, claim, and other applicable rights.",
          },
        ],
      },
      {
        heading: { es: "MARKETNEXA 7. Si el estudio no puede cumplir", en: "MARKETNEXA 7. If the studio cannot perform" },
        paragraphs: [
          {
            es: "Si advertimos que no podremos prestar el servicio en las condiciones acordadas, te lo comunicaremos y explicaremos las alternativas disponibles.",
            en: "If we determine that we cannot provide the service under the agreed conditions, we will inform you and explain the available alternatives.",
          },
          {
            es: "Podremos proponerte un nuevo calendario o una modificación del alcance, pero no los aplicaremos sin tu aceptación. Si corresponde cancelar y reembolsar, no sustituiremos el dinero por otro servicio, un cupón o saldo a favor sin tu consentimiento.",
            en: "We may propose a new schedule or a modification of the scope, but we will not apply them without your acceptance. If cancellation and refund apply, we will not replace the money with another service, a coupon, or store credit without your consent.",
          },
          {
            es: "Cuando el incumplimiento sea atribuible al estudio, se respetarán también las bonificaciones, compensaciones y demás consecuencias que establezca la legislación aplicable.",
            en: "When the non-performance is attributable to the studio, the credits, compensation, and other consequences established by applicable law will also be respected.",
          },
          {
            es: "Los imprevistos y las causas de fuerza mayor se evaluarán conforme a sus requisitos legales; no serán una razón automática para retener el pago.",
            en: "Unforeseen events and causes of force majeure will be assessed in accordance with their legal requirements; they will not be an automatic reason to retain the payment.",
          },
        ],
      },
      {
        heading: { es: "MARKETNEXA 8. Cargos duplicados, incorrectos o no reconocidos", en: "MARKETNEXA 8. Duplicate, incorrect, or unrecognized charges" },
        paragraphs: [
          {
            es: "Si identificas un posible error en el cobro, puedes reportarlo a consulta@marketnexa.com.mx.",
            en: "If you identify a possible billing error, you may report it to consulta@marketnexa.com.mx.",
          },
        ],
        bullets: [
          { es: "Si confirmamos un cargo duplicado, devolveremos íntegramente el cargo adicional.", en: "If we confirm a duplicate charge, we will fully refund the additional charge." },
          { es: "Si confirmamos un cobro superior al autorizado, corregiremos la diferencia cobrada indebidamente.", en: "If we confirm a charge higher than authorized, we will correct the difference improperly charged." },
          { es: "Si reportas un cargo no reconocido, revisaremos los registros disponibles y colaboraremos en la aclaración con el proveedor de pagos o la institución correspondiente.", en: "If you report an unrecognized charge, we will review the available records and collaborate in the clarification with the payment provider or the corresponding institution." },
        ],
        paragraphsAfter: [
          {
            es: "La devolución de un cargo duplicado o de una cantidad cobrada en exceso es una corrección de cobro, no un reembolso parcial por avance del proyecto.",
            en: "The refund of a duplicate charge or of an amount charged in excess is a billing correction, not a partial refund for project progress.",
          },
          {
            es: "Puedes acudir directamente a la institución emisora de tu tarjeta. Contactarnos primero no es un requisito para ejercer tus derechos ni suspende los plazos de aclaración establecidos por tu banco.",
            en: "You may go directly to the institution that issued your card. Contacting us first is not a requirement to exercise your rights, nor does it suspend the clarification periods established by your bank.",
          },
        ],
      },
      {
        heading: { es: "MARKETNEXA 9. Cómo presentar tu solicitud", en: "MARKETNEXA 9. How to submit your request" },
        paragraphs: [
          {
            es: "Escribe a consulta@marketnexa.com.mx con el asunto “Revisión de contratación MARKETNEXA” e incluye:",
            en: "Write to consulta@marketnexa.com.mx with the subject “MARKETNEXA Engagement Review” and include:",
          },
        ],
        bullets: [
          { es: "Paso 1: Nombre de la persona que contrató.", en: "Step 1: Name of the person who engaged the service." },
          { es: "Paso 2: Referencia y fecha de la contratación, si cuentas con ellas.", en: "Step 2: Reference and date of the engagement, if you have them." },
          { es: "Paso 3: Servicio al que se refiere la solicitud.", en: "Step 3: Service to which the request refers." },
          { es: "Paso 4: Una explicación breve de lo ocurrido y de la solución que solicitas.", en: "Step 4: A brief explanation of what happened and the solution you request." },
          { es: "Paso 5: Archivos, mensajes o comprobantes que ayuden a revisar el caso, cuando sean necesarios.", en: "Step 5: Files, messages, or receipts that help review the case, when necessary." },
        ],
        paragraphsAfter: [
          {
            es: "Si la solicitud se refiere a un cobro, podremos pedir información limitada para identificar la operación, como su fecha, importe y los últimos cuatro dígitos de la tarjeta.",
            en: "If the request refers to a charge, we may ask for limited information to identify the transaction, such as its date, amount, and the last four digits of the card.",
          },
          {
            es: "No envíes el número completo de tu tarjeta, su código de seguridad, contraseñas ni códigos de autenticación.",
            en: "Do not send your full card number, its security code, passwords, or authentication codes.",
          },
          {
            es: "La solicitud también podrá presentarse por los medios que reconozca la legislación aplicable. No exigiremos documentos que ya obren en nuestro poder ni información ajena a la revisión del caso.",
            en: "The request may also be submitted through the means recognized by applicable law. We will not require documents already in our possession or information unrelated to the review of the case.",
          },
        ],
      },
      {
        heading: { es: "MARKETNEXA 10. Cómo te comunicamos la resolución", en: "MARKETNEXA 10. How we communicate the resolution" },
        paragraphs: [
          {
            es: "Confirmaremos la recepción y revisaremos la solicitud sin demoras injustificadas. Si hace falta información indispensable, te indicaremos cuál es y para qué la necesitamos.",
            en: "We will confirm receipt and review the request without unjustified delays. If essential information is missing, we will tell you what it is and why we need it.",
          },
          {
            es: "Te comunicaremos por escrito:",
            en: "We will communicate to you in writing:",
          },
        ],
        bullets: [
          { es: "El resultado de la revisión.", en: "The result of the review." },
          { es: "Los motivos de la decisión.", en: "The reasons for the decision." },
          { es: "La solución que corresponda.", en: "The applicable solution." },
          { es: "Cuando exista un reembolso, el importe y la información disponible sobre su trámite.", en: "When a refund exists, the amount and the available information about its processing." },
        ],
        paragraphsAfter: [
          {
            es: "La atención se realizará dentro de los plazos legales aplicables a la naturaleza de la reclamación. La revisión interna o la participación de un proveedor de pagos no se utilizarán para ampliar esos plazos ni para condicionar un derecho legal a una autorización discrecional del estudio.",
            en: "The handling will be carried out within the legal periods applicable to the nature of the claim. The internal review or the participation of a payment provider will not be used to extend those periods or to condition a legal right on a discretionary authorization from the studio.",
          },
          {
            es: "Si no estás conforme, puedes solicitar una nueva revisión aportando los elementos que consideres pertinentes, sin que esto sea obligatorio antes de acudir a otra instancia.",
            en: "If you are not satisfied, you may request a new review by providing the elements you consider pertinent, without this being mandatory before going to another instance.",
          },
        ],
      },
      {
        heading: { es: "MARKETNEXA 11. Cómo se realiza el reembolso", en: "MARKETNEXA 11. How the refund is made" },
        paragraphs: [
          {
            es: "Nuestros servicios se pagan exclusivamente mediante tarjeta de crédito o débito. Por ello, los reembolsos se tramitarán al mismo medio de pago y a favor de quien realizó el pago.",
            en: "Our services are paid exclusively by credit or debit card. Therefore, refunds will be processed to the same payment method and in favor of the person who made the payment.",
          },
          {
            es: "Si la tarjeta fue sustituida, cancelada o presenta alguna limitación, revisaremos con el proveedor de pagos y, cuando corresponda, con la institución emisora el procedimiento que permita devolver los recursos de manera segura. Esta situación no extingue un reembolso procedente.",
            en: "If the card was replaced, canceled, or has any limitation, we will review with the payment provider and, where applicable, with the issuing institution the procedure that allows the funds to be returned securely. This situation does not extinguish an applicable refund.",
          },
          {
            es: "Una vez determinado que corresponde devolver el dinero, tramitaremos el reembolso sin demoras injustificadas y dentro del plazo legal aplicable. Te proporcionaremos la referencia o constancia disponible.",
            en: "Once it is determined that the money must be returned, we will process the refund without unjustified delays and within the applicable legal period. We will provide you with the available reference or confirmation.",
          },
          {
            es: "El tiempo para que el abono aparezca en tu estado de cuenta puede depender de la institución emisora. Te informaremos el plazo estimado que comunique el proveedor y daremos seguimiento si el movimiento no se refleja dentro de ese periodo.",
            en: "The time for the credit to appear on your account statement may depend on the issuing institution. We will inform you of the estimated period communicated by the provider and will follow up if the transaction is not reflected within that period.",
          },
        ],
      },
      {
        heading: { es: "MARKETNEXA 12. Los materiales después de una cancelación", en: "MARKETNEXA 12. The materials after a cancellation" },
        paragraphs: [
          {
            es: "Si la contratación se cancela con reembolso total, documentaremos sus efectos sobre los materiales del proyecto y los derechos que correspondan conforme a la ley y a los acuerdos válidos de la contratación.",
            en: "If the engagement is canceled with a full refund, we will document its effects on the project materials and the rights that apply in accordance with the law and the valid agreements of the engagement.",
          },
          {
            es: "La recepción de propuestas o archivos no concede, por sí sola, derechos distintos de los pactados. A su vez, la cancelación no nos autoriza a reutilizar tus marcas, datos personales o materiales confidenciales en otros proyectos.",
            en: "The receipt of proposals or files does not, by itself, grant rights other than those agreed. In turn, the cancellation does not authorize us to reuse your trademarks, personal data, or confidential materials in other projects.",
          },
          {
            es: "La supresión y conservación de información se realizarán conforme a nuestra Política de Privacidad y a las obligaciones legales aplicables.",
            en: "The deletion and retention of information will be carried out in accordance with our Privacy Policy and applicable legal obligations.",
          },
        ],
      },
      {
        heading: { es: "MARKETNEXA 13. Tus derechos y las actualizaciones de esta política", en: "MARKETNEXA 13. Your rights and updates to this policy" },
        paragraphs: [
          {
            es: "Esta política no exige que renuncies a reclamaciones, aclaraciones bancarias, bonificaciones, compensaciones o acciones que legalmente te correspondan.",
            en: "This policy does not require you to waive claims, bank clarifications, credits, compensation, or actions that legally correspond to you.",
          },
          {
            es: "Puedes acudir ante la Procuraduría Federal del Consumidor o las demás autoridades competentes sin agotar previamente una revisión interna.",
            en: "You may go before the Federal Consumer Protection Agency or the other competent authorities without first exhausting an internal review.",
          },
          {
            es: "Las actualizaciones se publicarán en marketnexa.com.mx con su fecha correspondiente. Cada contratación conservará las condiciones que le resulten aplicables desde su celebración; una modificación posterior no podrá reducir retroactivamente tus derechos ni utilizarse para rechazar una solicitud que antes resultaba procedente.",
            en: "Updates will be published on marketnexa.com.mx with their corresponding date. Each engagement will retain the conditions applicable to it from its execution; a subsequent modification may not retroactively reduce your rights or be used to reject a request that previously applied.",
          },
        ],
      },
    ],
  },
];

export function getLegalDoc(slug: string): LegalDoc | undefined {
  return legalDocs.find((doc) => doc.slug === slug);
}
