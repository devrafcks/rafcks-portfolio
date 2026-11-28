/** Opções fixas do formulário de contato, usadas no navegador e na API. Os rótulos ficam nos dicionários. */
export const contactRoles = ["founder", "recruiter", "product", "developer", "designer", "other"] as const;
export const contactReasons = ["project", "job", "freelance", "partnership", "other"] as const;
export type ContactRole = (typeof contactRoles)[number];
export type ContactReason = (typeof contactReasons)[number];
