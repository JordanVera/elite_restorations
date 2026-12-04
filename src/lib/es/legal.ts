import type { LegalSection } from '@/lib/legal';
import { site } from '@/lib/site';

const address = `${site.address.streetAddress}, ${site.address.addressLocality}, ${site.address.addressRegion} ${site.address.postalCode}`;
const host = site.url.replace('https://', '');

export const legalEffectiveDateEs = '13 de noviembre de 2026';

export const privacySectionsEs: LegalSection[] = [
  {
    heading: 'A quién cubre',
    paragraphs: [
      `${site.name} es una empresa familiar de restauración, remodelación y techos en ${address}. Esta política explica qué recopilamos en ${host} y cómo lo usamos. Está escrita en lenguaje claro para un contratista de servicios del hogar en Texas.`,
      `Las preguntas sobre esta política van a ${site.email} o al ${site.phone.display}.`,
    ],
  },
  {
    heading: 'Información que recopilamos',
    paragraphs: [
      'El formulario de contacto, el de emergencia y el del programa para agentes inmobiliarios son la forma en que nos llega la mayor parte de la información. Según el formulario, usted puede enviar:',
    ],
    items: [
      'Su nombre',
      'Número de teléfono',
      'Correo electrónico',
      'La dirección de la propiedad o el código postal',
      'El tipo de trabajo, y si es un reclamo de seguro',
      'Una aseguradora, si usted la incluye',
      'Cómo prefiere que lo contactemos',
      'Una descripción del trabajo, del daño o de la referencia',
      'Fotografías de la propiedad o del trabajo',
      'El nombre de una empresa o de una inmobiliaria, en el formulario de agentes',
      'La dirección de la página desde la que envió el formulario, incluidas las etiquetas de seguimiento de ese enlace',
    ],
  },
  {
    heading: 'Llamadas y correo',
    paragraphs: [
      `Si llama al ${site.phone.display} o escribe a ${site.email}, guardamos lo que nos dice para poder responder y, si nos contrata, para hacer el trabajo.`,
      'El servidor del sitio puede guardar registros técnicos básicos, como el tipo de navegador y la página solicitada, para que el sitio siga funcionando. No usamos esos registros para armar un perfil de mercadeo suyo.',
    ],
  },
  {
    heading: 'Cómo la usamos',
    paragraphs: [
      'Usamos los envíos del formulario, las fotos y los mensajes para responder, agendar una visita, preparar un estimado y hacer el trabajo si usted nos contrata. Las fotos del trabajo sirven para entender lo que envió y para planear o documentar el proyecto, incluido el secado, las reparaciones y las notas que usted puede compartir con una aseguradora.',
      'No usamos esta información para venderle productos que no tienen que ver con el trabajo, y no lo agregamos a una lista que rentamos o vendemos.',
    ],
  },
  {
    heading: 'No vendemos información personal',
    paragraphs: [
      'No vendemos su nombre, teléfono, correo, dirección ni fotos. No los compartimos con intermediarios de datos.',
    ],
  },
  {
    heading: 'Quién más la ve',
    paragraphs: [
      'Las personas de Elite Restorations que contestan el teléfono y llevan los trabajos ven las consultas para poder responder. Los proveedores de correo y del sitio web procesan el mensaje para que nos llegue. Se usan para entregarlo, no para anunciarle otras empresas.',
      'No enviamos un formulario a una aseguradora por nuestra cuenta. Si usted nos contrata, la documentación que preparamos es suya para compartirla con su aseguradora. Su aseguradora decide qué cubre la póliza.',
    ],
  },
  {
    heading: 'Cuánto tiempo la guardamos',
    paragraphs: [
      'Guardamos los datos de la consulta el tiempo necesario para responder, hacer el trabajo y conservar registros ordinarios del negocio, como estimados y facturas. Puede pedirnos que borremos una consulta que no se convirtió en trabajo escribiendo a ' +
        site.email +
        '. Podemos conservar registros que debamos guardar por impuestos, seguro o una disputa.',
    ],
  },
  {
    heading: 'Sus opciones',
    paragraphs: [
      'Puede llamar en lugar de usar un formulario. Puede omitir las fotos y, en el formulario de estimado, el correo. Los formularios piden un nombre y un teléfono para que podamos responder.',
    ],
  },
  {
    heading: 'Cambios',
    paragraphs: [
      `Si cambiamos esta política, actualizaremos la fecha de vigencia al inicio de la página. Esta versión entra en vigor el ${legalEffectiveDateEs}.`,
    ],
  },
];

export const termsSectionsEs: LegalSection[] = [
  {
    heading: 'Este sitio',
    paragraphs: [
      `${host} describe remodelación, restauración y techos de ${site.name} en el área de Houston. Las páginas son información general sobre cómo trabajamos. No son una promesa de que una reparación en particular sea la correcta para su casa, y enviar un formulario no es un contrato que ya hayamos aceptado.`,
    ],
  },
  {
    heading: 'Solicitudes y estimados',
    paragraphs: [
      'El formulario de contacto, el de emergencia y el de agentes inmobiliarios envían una solicitud. Enviar uno no reserva una cuadrilla y no crea un contrato de construcción. Confirmamos el trabajo, el calendario y el precio con usted por separado, por lo general después de ver la propiedad o las fotos que envió.',
      'Un estimado describe el trabajo para el que se escribió. Si abrimos un muro o un techo y encontramos algo que la primera vista no podía mostrar, como madera mojada en el muro o madera dañada bajo las tejas, se lo decimos antes de que el trabajo pase de lo que ese estimado describía.',
    ],
  },
  {
    heading: 'Solicitudes de emergencia',
    paragraphs: [
      `Si está entrando agua o un techo está abierto, llame al ${site.phone.display}. El formulario en línea llega al mismo equipo, y es una solicitud de que le devolvamos la llamada, no una hora de llegada prometida.`,
      'El horario de la oficina es de lunes a sábado, de 8:00 AM a 6:00 PM. Domingo: cerrado.',
    ],
  },
  {
    heading: 'Seguro',
    paragraphs: [
      'Podemos fotografiar el daño y anotar lo que secamos o reparamos. Su aseguradora decide qué cubre su póliza. Nada en este sitio es una promesa de cobertura ni de un pago del reclamo.',
    ],
  },
  {
    heading: 'Fotos que usted sube',
    paragraphs: [
      'Las fotos adjuntas a un formulario se usan para responder y para hacer el trabajo. No envíe fotos de personas que no quiere que veamos, ni documentos que no sean de la propiedad. Usted es responsable de tener el derecho de compartir lo que sube. No vendemos esas fotos.',
    ],
  },
  {
    heading: 'El trabajo en sí',
    paragraphs: [
      'Si nos contrata, el acuerdo del trabajo es el que hacemos con usted para ese proyecto. Estos términos cubren el sitio y los formularios de solicitud. No son el contrato de construcción.',
    ],
  },
  {
    heading: 'Uso del sitio',
    paragraphs: [
      'No use mal los formularios, no intente dañar el sitio y no envíe una solicitud que sepa que es falsa. Los artículos y las páginas de servicios son una orientación general. Una visita, un estimado por escrito o un contrato es la forma en que se define un trabajo.',
    ],
  },
  {
    heading: 'Ley de Texas',
    paragraphs: [
      `Estos términos se rigen por las leyes del estado de Texas. ${site.name} está en Houston, condado de Harris, en ${address}.`,
      `Si cambiamos esta página, actualizaremos la fecha de vigencia. Esta versión entra en vigor el ${legalEffectiveDateEs}. Preguntas: ${site.email} o ${site.phone.display}.`,
    ],
  },
];
