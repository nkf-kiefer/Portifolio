import { CERTIFICATE_FILES } from "./content-assets";

export const SITE = {
  name: "Natália Kiefer",
  email: "nataliakiefer00@gmail.com",
  github: "https://github.com/nkf-kiefer",
  linkedin: "https://www.linkedin.com/in/nat%C3%A1lia-kiefer-0ab9a4286/",
  /** Exibição e links de contato (Brasil). */
  phoneDisplay: "+55 (31) 9 9782-8548",
  phoneTel: "+5531997828548",
  /** Abre conversa no WhatsApp com o mesmo número. */
  phoneWhatsApp: "https://wa.me/5531997828548",
  /** Fallback se um item de certificação não tiver URL nem assetKey. */
  placeholderCertPdf: CERTIFICATE_FILES.powerApps,
} as const;
