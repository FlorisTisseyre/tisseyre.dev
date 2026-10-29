// Shapes of the UI dictionaries (src/i18n/fr.ts is the source, src/i18n/en.ts the translation).

/**
 * What the English dictionary must hold for a French one: every key French has, same shape, plus any key French
 * does not have yet (index signature). A key added to fr.ts and missing from en.ts fails the typecheck in en.ts.
 */
export type Covers<F> = F extends string
  ? string
  : F extends boolean | number
    ? F
    : F extends readonly (infer U)[]
      ? readonly Covers<U>[]
      : F extends object
        ? { [K in keyof F]: Covers<F[K]> } & { [extra: string]: unknown }
        : F;

/** A French dictionary may leave out any key: English shows instead. Arrays are taken whole. */
export type DeepPartial<T> = T extends readonly unknown[] ? T : T extends object ? { [K in keyof T]?: DeepPartial<T[K]> } : T;
