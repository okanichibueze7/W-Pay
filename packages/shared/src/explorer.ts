/**
 * Explorer helper shared by checkout and dashboards.
 *
 * Uses the Stellar Expert explorer route that matches the active Stellar
 * network passphrase. It only produces a URL for public/testnet; arbitrary
 * or unknown passphrases (including futurenet) intentionally return null
 * so dashboards never link a hash to the wrong explorer.
 */

export function explorerNetwork(
  networkPassphrase: string | null,
): "public" | "testnet" | null {
  if (!networkPassphrase) return "testnet";
  if (networkPassphrase.startsWith("Public Global Stellar Network"))
    return "public";
  if (networkPassphrase.startsWith("Test SDF Network"))
    return "testnet";
  return null;
}

export function explorerUrl(
  hash: string,
  networkPassphrase: string | null,
): string | null {
  const network = explorerNetwork(networkPassphrase);
  return network ? `https://stellar.expert/explorer/${network}/tx/${hash}` : null;
}
