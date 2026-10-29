// Shape of the English dictionary (src/i18n/fr.ts is the source and gives the shape, src/i18n/en.ts the translation).

/**
 * What a translation of a French dictionary may hold: any of its keys, same shape, none required (a key English
 * lacks shows in French), and keys French no longer has (orphans, until the translator removes them). So an
 * English that lags behind its French never fails the typecheck, hence never the build; `yarn i18n:check` is the
 * strict check.
 */
export type Translation<F> = F extends string
  ? string
  : F extends boolean | number
    ? F
    : F extends readonly (infer U)[]
      ? readonly Translation<U>[]
      : F extends object
        ? { [K in keyof F]?: Translation<F[K]> } & { [extra: string]: unknown }
        : F;
