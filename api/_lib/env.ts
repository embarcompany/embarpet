// O projeto não instala @types/node; a função só precisa ler variáveis de ambiente.
declare const process: { env: Record<string, string | undefined> };

export function env(name: string): string | undefined {
  const value = process.env[name]?.trim();
  return value ? value : undefined;
}

/** Existe variável de nome parecido (minúsculas, espaço, hífen)? Nunca devolve o nome nem o valor. */
export const envLookalike = (name: string) => {
  const plain = (text: string) => text.toUpperCase().replace(/[^A-Z]/g, "");
  return Object.keys(process.env).some((key) => key !== name && plain(key).includes(plain(name)));
};
