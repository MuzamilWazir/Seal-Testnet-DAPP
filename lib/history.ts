export interface HistoryItem {
  id: string;
  type: "encrypt" | "decrypt";
  encryptedHex: string;
  decryptedMessage?: string;
  backupKey?: string;
  objectId: string;
  packageId: string;
  timestamp: number;
  txHash?: string;
  walletAddress: string;
}

const STORAGE_PREFIX = "seal_history_";

function storageKey(walletAddress: string): string {
  return `${STORAGE_PREFIX}${walletAddress.toLowerCase()}`;
}

export function getHistory(walletAddress: string): HistoryItem[] {
  if (typeof window === "undefined" || !walletAddress) return [];
  const stored = localStorage.getItem(storageKey(walletAddress));
  if (!stored) return [];
  try {
    return JSON.parse(stored);
  } catch {
    return [];
  }
}

export function addToHistory(
  item: Omit<HistoryItem, "id" | "timestamp">
) {
  const walletAddress = item.walletAddress;
  if (!walletAddress) return null;
  
  const history = getHistory(walletAddress);
  const newItem: HistoryItem = {
    ...item,
    id: crypto.randomUUID(),
    timestamp: Date.now(),
  };
  history.unshift(newItem);
  localStorage.setItem(storageKey(walletAddress), JSON.stringify(history));
  return newItem;
}

export function clearHistory(walletAddress: string) {
  if (!walletAddress) return;
  localStorage.removeItem(storageKey(walletAddress));
}

export function deleteHistoryItem(id: string, walletAddress: string) {
  if (!walletAddress) return;
  const history = getHistory(walletAddress).filter((item) => item.id !== id);
  localStorage.setItem(storageKey(walletAddress), JSON.stringify(history));
}
