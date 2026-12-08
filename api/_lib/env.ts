// O projeto não instala @types/node; a função só precisa ler variáveis de ambiente.
declare const process: { env: Record<string, string | undefined> };

export function env(name: string): string | undefined {
  const value = process.env[name]?.trim();
  return value ? value : undefined;
}
