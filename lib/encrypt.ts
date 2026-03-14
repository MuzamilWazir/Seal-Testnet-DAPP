import { sealClient } from "./suiClient";

const PACKAGE_ID = process.env.NEXT_PUBLIC_SEAL_PACKAGE_ID || "0x7d826d422fa292d80f22dc5b61ee2bc34212fc564130047770530aa5cb480b40";
const OBJECT_ID = process.env.NEXT_PUBLIC_SEAL_POLICY_OBJECT_ID || "0x475c3682d5c63007c58b57d33d55879348e84244e821bb7220f193c66344f1a4";

export async function encryptMessage(message: string) {
  const data = new TextEncoder().encode(message);

  console.log("Encrypting message with SealClient...", {
    threshold: 1,
    packageId: PACKAGE_ID,
    id: OBJECT_ID,
    dataLength: data.length,
  });

  try {
    const { encryptedObject, key } = await sealClient.encrypt({
      threshold: 1,
      packageId: PACKAGE_ID,
      id: OBJECT_ID,
      data,
    });

    console.log("Encryption successful!", { encryptedObject, key });
    return { encryptedObject, key };
  } catch (error) {
    console.error("SealClient encrypt error:", error);
    throw error;
  }
}
