export type ExperienceLevel = "beginner" | "intermediate" | "professional" | "no_experience";
export type AccountType = "freelancer" | "client";
export type WorkTypeOption = "freelance" | "part_time" | "full_time";
export type MessagingPrivacy = "everyone" | "verified" | "none";

export interface PortfolioProject {
  id: string;
  title: string;
  description: string | null;
  image_url: string | null;
  video_drive_url: string | null;
  is_featured?: boolean;
  sort_order?: number;
}

export interface DakhlProfile {
  id: string;
  username: string;
  display_name: string;
  job_title?: string | null;
  avatar_url: string | null;
  cover_url?: string | null;
  governorate: string | null;
  city: string | null;
  bio: string | null;
  portfolio_url?: string | null;
  projects?: PortfolioProject[];
  experience_level: ExperienceLevel | null;
  profile_completed: boolean;
  skills: string[];
  interests: string[];
  available_for_work?: boolean;
  work_types?: WorkTypeOption[];
  offers_services?: boolean;
  seeking_work?: boolean;
  messaging_privacy?: MessagingPrivacy;
  has_balance?: boolean;
  wallet_priority?: number;
  review_score?: number;
  review_count?: number;
  account_type?: AccountType;
  updatedAtMs?: number;
}

export interface AuthMeta {
  email: string;
  emailVerified: boolean;
  isSuperUser: boolean;
}

export interface WalletRecord {
  userId: string;
  balance_egp: number;
  remaining_transactions: number;
  is_unlocked: boolean;
  updatedAtMs: number;
}

export type TopupStatus = "pending" | "approved" | "rejected";

export interface TopupRequestRecord {
  id: string;
  userId: string;
  userDisplayName: string;
  username: string;
  userEmail: string;
  requested_transactions: number;
  calculated_amount_egp: number;
  transfer_reference: string | null;
  receipt_image_url: string;
  status: TopupStatus;
  approved_transactions: number | null;
  approved_amount_egp: number | null;
  admin_note: string | null;
  reviewed_by: string | null;
  createdAtMs: number;
}

export interface WalletTransactionRecord {
  id: string;
  userId: string;
  type: "credit" | "debit";
  title: string;
  amount_egp: number;
  transactions_delta: number;
  requestId: string | null;
  createdBy: string;
  createdAtMs: number;
}

export interface WalletSettingsRecord {
  transaction_price_egp: number;
  min_transactions: number;
  updatedAtMs: number;
}

export type ConnectionRequestStatus = "pending" | "accepted" | "declined";
export type DealStatus = "active" | "delivered" | "cancelled";
export type DeliveryCheckStatus = "pending" | "not_delivered" | "delivered";

export interface ConnectionRequestRecord {
  id: string;
  fromUserId: string;
  fromDisplayName: string;
  fromUsername: string;
  fromAccountType: AccountType;
  toUserId: string;
  toDisplayName: string;
  toUsername: string;
  message: string;
  status: ConnectionRequestStatus;
  createdAtMs: number;
  respondedAtMs: number | null;
  deal_status?: DealStatus;
  accepted_fee_egp?: number | null;
  lastMessageAtMs?: number | null;
  delivery_check_status?: DeliveryCheckStatus;
  delivery_checked_at_ms?: number | null;
  delivery_checked_by?: string | null;
  deliveredAtMs?: number | null;
  deliveredBy?: string | null;
  cancelledAtMs?: number | null;
  cancelledBy?: string | null;
  refunded_amount_egp?: number | null;
}

export type NotificationType =
  | "client_request"
  | "request_accepted"
  | "request_declined"
  | "chat_message"
  | "deal_delivered"
  | "deal_cancelled";

export interface NotificationRecord {
  id: string;
  userId: string;
  actorUserId: string;
  actorDisplayName: string;
  actorUsername: string;
  actorAccountType: AccountType;
  type: NotificationType;
  title: string;
  body: string;
  requestId: string;
  is_read: boolean;
  createdAtMs: number;
}

export interface ChatMessageRecord {
  id: string;
  requestId: string;
  senderId: string;
  recipientId: string;
  senderDisplayName: string;
  text: string;
  createdAtMs: number;
}
