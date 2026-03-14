import { sealClient } from "./suiClient";

export async function encryptMessage(message: string) {
  const data = new TextEncoder().encode(message);

  console.log("Encrypting message with SealClient...", {
    threshold: 1,
    packageId: "0x7d826d422fa292d80f22dc5b61ee2bc34212fc564130047770530aa5cb480b40",
    id: "0x475c3682d5c63007c58b57d33d55879348e84244e821bb7220f193c66344f1a4",
    dataLength: data.length,
  });

  try {
    const { encryptedObject, key } = await sealClient.encrypt({
      threshold: 1,
      packageId:
        "0x7d826d422fa292d80f22dc5b61ee2bc34212fc564130047770530aa5cb480b40",
      id: "0x475c3682d5c63007c58b57d33d55879348e84244e821bb7220f193c66344f1a4",
      data,
    });

    console.log("Encryption successful!", { encryptedObject, key });
    return { encryptedObject, key };
  } catch (error) {
    console.error("SealClient encrypt error:", error);
    throw error;
  }
}