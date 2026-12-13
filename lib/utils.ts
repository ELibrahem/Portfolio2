export const asset = (path: string) =>
  `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}${path}`;

const LATIN_RUN = /\.?[A-Za-z][A-Za-z0-9#+./&\- ]*[A-Za-z0-9#+]\.?|\.?[A-Za-z]/g;

export const isolateLatin = (text: string) =>
  text.replace(LATIN_RUN, (run) => `\u2066${run}\u2069`);
