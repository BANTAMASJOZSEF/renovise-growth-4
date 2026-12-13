import { emailMarketing, funnelLandingPage, urlapokLeadCapture } from "./conversion";
import { automatizalas, crmRendszer, marketingStrategia } from "./system";
import { facebookHirdetes, googleHirdeteskezeles, weboldalKeszites } from "./visibility";
import { SERVICE_GROUPS, type Service, type ServiceGroupKey } from "./types";

export * from "./types";

/** Homepage / listing order. */
export const SERVICES: Service[] = [
  marketingStrategia,
  googleHirdeteskezeles,
  facebookHirdetes,
  weboldalKeszites,
  funnelLandingPage,
  urlapokLeadCapture,
  crmRendszer,
  automatizalas,
  emailMarketing,
];

export function getService(slug: string): Service | undefined {
  return SERVICES.find((service) => service.slug === slug);
}

export function servicesInGroup(key: ServiceGroupKey): Service[] {
  return SERVICES.filter((service) => service.group === key);
}

export function getGroup(key: ServiceGroupKey) {
  return SERVICE_GROUPS.find((group) => group.key === key);
}

export function getRelatedServices(slug: string): Service[] {
  const service = getService(slug);
  if (!service) return [];
  return service.related
    .map((relatedSlug) => getService(relatedSlug))
    .filter((related): related is Service => Boolean(related));
}
