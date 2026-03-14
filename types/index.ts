// Wallet information
export interface WalletInfo {
  address: string;
  balance?: number;
  network?: string;
}

// Encryption result
export interface EncryptionResult {
  encryptedObject: string;
  key: string;
}

// Decryption result
export interface DecryptionResult {
  decryptedMessage: string;
}

// Stored message history
export interface MessageHistoryItem {
  id: string;
  type: "encrypt" | "decrypt";
  originalMessage?: string;
  encryptedMessage: string;
  decryptedMessage?: string;
  timestamp: number;
}

// Seal server configuration
export interface SealServerConfig {
  objectId: string;
  weight: number;
  aggregatorUrl: string;
}

// Encrypt form state
export interface EncryptFormState {
  message: string;
  encrypted?: string;
  backupKey?: string;
  loading: boolean;
}

// Decrypt form state
export interface DecryptFormState {
  encryptedData: string;
  decryptedResult?: string;
  loading: boolean;
}