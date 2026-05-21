import { IS_DB_CONFIGURED } from "@/lib/db/client";

export interface ConversationSummary {
  id: string;
  subject: string | null;
  lastMessageAt: string;
  unread: number;
}

export async function listConversations(_userId: string): Promise<ConversationSummary[]> {
  if (!IS_DB_CONFIGURED) return [];
  // TODO: query `conversations` joined with last message.
  return [];
}
