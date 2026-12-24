export interface BaseWebsocketPayload {
  timestamp: string;
  event_id: string;
}

export interface SystemPayload extends BaseWebsocketPayload {
  message: string;
  severity: "info" | "warning" | "critical";
  action_required?: boolean;
}

export type WebsocketPayload = SystemPayload;

/** A chat message pushed by the server. Only the fields the app reads are typed. */
export interface ChatMessagePayload extends BaseWebsocketPayload {
  chat_uuid: string;
  [field: string]: unknown;
}

export interface ChatTypingPayload extends BaseWebsocketPayload {
  chat_uuid: string;
  is_typing: boolean;
  [field: string]: unknown;
}
