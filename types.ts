
export interface User {
  id: string;
  name: string;
  email: string;
  password?: string; // Should not be stored long term in a real app
  credits: number;
  role: 'user' | 'admin';
  status: 'active' | 'blocked';
}

export interface CreditPackage {
  id: string;
  name: string;
  credits: number;
  price: number;
}

export interface PaymentDetails {
  methodName: string;
  accountNumber: string;
  qrCodeUrl: string;
}

export interface AppSettings {
  paymentDetails: PaymentDetails;
  creditPackages: CreditPackage[];
}

export interface PaymentRequest {
  id: string;
  userId: string;
  userEmail: string;
  packageId: string;
  packageName: string;
  trxId: string;
  status: 'pending' | 'approved' | 'rejected';
  createdAt: string;
}

export type AspectRatio = "1:1" | "16:9" | "9:16" | "4:3" | "3:4";

export interface GeneratedImage {
  id: string;
  url: string;
  prompt: string;
  createdAt: string;
}
