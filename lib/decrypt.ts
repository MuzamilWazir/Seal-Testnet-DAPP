import { sealClient, suiClient } from "./suiClient";
import { SessionKey } from "@mysten/seal";
import { Transaction } from "@mysten/sui/transactions";

const PACKAGE_ID = process.env.NEXT_PUBLIC_SEAL_PACKAGE_ID || "0x7d826d422fa292d80f22dc5b61ee2bc34212fc564130047770530aa5cb480b40";
const OBJECT_ID = process.env.NEXT_PUBLIC_SEAL_POLICY_OBJECT_ID || "0x475c3682d5c63007c58b57d33d55879348e84244e821bb7220f193c66344f1a4";

export async function decryptMessage(
  encryptedHex: string,
  signPersonalMessage: any,
  signAndExecuteTransaction: any,
  userAddress: string
) {
  try {
    const encryptedBytes = Uint8Array.from(
      Buffer.from(encryptedHex.replace("0x", ""), "hex")
    );

    const sessionKey = await SessionKey.create({
      address: userAddress,
      packageId: PACKAGE_ID,
      ttlMin: 10,
      suiClient,
    });

    const message = sessionKey.getPersonalMessage();
    console.log("Message to sign:", new TextDecoder().decode(message));

    const result = await signPersonalMessage({ message });
    let signature = typeof result === 'string' ? result : result.signature;
    
    if (!signature) {
      throw new Error("No signature received from wallet");
    }

    console.log("Signature length:", signature.length);
    await sessionKey.setPersonalMessageSignature(signature);
    console.log("Signature set successfully!");

    const tx = new Transaction();
    tx.setSender(userAddress);
    tx.moveCall({
      target: `${PACKAGE_ID}::seal_policy::seal_approve`,
      arguments: [
        tx.pure.vector("u8", Array.from(Buffer.from(OBJECT_ID.replace("0x", ""), "hex"))),
      ],
    });

    console.log("Executing on-chain transaction...");
    const txResult = await signAndExecuteTransaction({
      transaction: tx,
    });
    
    console.log("Transaction executed:", txResult.digest);
    console.log("Transaction successful! Gas used:", txResult.effects?.gasUsed?.computationCost);

    const txBytes = await tx.build({
      client: suiClient,
      onlyTransactionKind: true,
    });

    console.log("Starting decryption...");
    const decryptedBytes = await sealClient.decrypt({
      data: encryptedBytes,
      sessionKey,
      txBytes,
    });

    return {
      message: new TextDecoder().decode(decryptedBytes),
      txDigest: txResult.digest,
    };
  } catch (error) {
    console.error("Decryption failed:", error);
    throw new Error(error instanceof Error ? error.message : "Decryption failed");
  }
}
