"use client";

import { explorerUrl } from "@wpay/shared";
import { Button } from "@wpay/ui";

export interface TransactionHashCellProps {
  txHash: string | null;
  networkPassphrase: string | null;
  label?: string;
}

export function TransactionHashCell({
  txHash,
  networkPassphrase,
  label = "Transaction hash",
}: TransactionHashCellProps): React.ReactElement | null {
  if (!txHash) return null;

  const explorer = explorerUrl(txHash, networkPassphrase);
  let copied = false;

  async function copy(): Promise<void> {
    try {
      await navigator.clipboard.writeText(txHash);
      copied = true;
      setTimeout(() => {
        copied = false;
      }, 1800);
    } catch {
      copied = false;
    }
  }

  const display = txHash.length > 40
    ? `${txHash.slice(0, 12)}…${txHash.slice(-12)}`
    : txHash;

  return (
    <td className="wp-mono" style={{ maxWidth: 360 }}>
      <span
        className="wp-copyable"
        title={txHash}
        aria-label={`${label}: ${txHash}`}
      >
        {display}
      </span>
      <br />
      {explorer ? (
        <a
          href={explorer}
          target="_blank"
          rel="noreferrer noopener"
          className="wp-inline-link"
          style={{ display: "inline-block", marginTop: 4 }}
        >
          View on explorer
        </a>
      ) : (
        <span className="wp-muted" style={{ display: "inline-block", marginTop: 4 }}>
          network not supported
        </span>
      )}
      <Button
        small
        variant="secondary"
        onClick={copy}
        ariaLabel={copied ? "Hash copied" : `Copy ${label}`}
        style={{ display: "inline-block", marginTop: 4, marginLeft: 6 }}
      >
        {copied ? "Copied" : "Copy"}
      </Button>
    </td>
  );
}
