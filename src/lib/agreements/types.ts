export type AdminAgreementSummary = {
  id: string;
  title: string;
  status: "PENDING" | "SIGNED";
  originalFilename: string;
  originalSizeBytes: number;
  originalSha256: string;
  signedSha256: string | null;
  signerName: string | null;
  signerEmail: string | null;
  signatureMode: "DRAW" | "TYPE" | null;
  signedAt: string | null;
  signerIp: string | null;
};

export type CustomerAgreementSummary = {
  id: string;
  title: string;
  status: "PENDING" | "SIGNED";
  originalFilename: string;
  signerName: string | null;
  signedAt: string | null;
  signedSha256: string | null;
};
