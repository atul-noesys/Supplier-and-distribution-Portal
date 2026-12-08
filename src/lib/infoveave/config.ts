/**
 * Per-project Infoveave tenant config.
 * This portal's tenant is `nooms` — do not overwrite with another app's tenant.
 */
export const INFOVEAVE_TENANT =
  process.env.INFOVEAVE_TENANT ??
  process.env.NEXT_PUBLIC_INFOVEAVE_TENANT ??
  "nooms";

export const INFOVEAVE_BASE_URL =
  process.env.INFOVEAVE_BASE_URL ??
  process.env.NEXT_PUBLIC_INFOVEAVE_BASE_URL ??
  `https://${INFOVEAVE_TENANT}.infoveave.app`;
