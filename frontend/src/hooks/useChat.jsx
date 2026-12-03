import { useState } from "react";
import api from "~/services/api";

function useChat({ conversationId = null, setConversationId }) {
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(false);

  // Chuẩn hóa tin nhắn từ backend
  const formatMessage = (message, role) => {
    const isObject = typeof message === "object" && message !== null;

    const createdAt = isObject ? message.created_at : null;

    return {
      id: isObject ? message.id : Date.now() + Math.random(),

      role: isObject ? message.role : role,

      content: isObject ? message.content : message,

      time: createdAt
        ? new Date(createdAt).toLocaleTimeString("vi-VN", {
            hour: "2-digit",
            minute: "2-digit",
          })
        : new Date().toLocaleTimeString("vi-VN", {
            hour: "2-digit",
            minute: "2-digit",
          }),
    };
  };

  // Gửi câu hỏi và nhận câu trả lời từ backend~
  const handleSend = async (content) => {
    const userMessage = formatMessage(content, "user");

    setMessages((prev) => [...prev, userMessage]);

    setLoading(true);
    try {
      const response = await api.post("/chat", {
        message: content,
        conversation_id: conversationId,
      });

      const data = response.data;
      if (setConversationId) {
        setConversationId(data.conversation_id);
      }

      const assistantMessage = formatMessage(
        data.assistant_message,
        "assistant"
      );

      setMessages((prev) => [...prev, assistantMessage]);
    } catch (err) {
      console.log(err.response?.data?.detail);
    } finally {
      setLoading(false);
    }
  };

  return {
    messages,
    setMessages,
    loading,
    handleSend,
  };
}

export default useChat;
