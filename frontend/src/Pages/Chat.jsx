import { useState } from "react";
import api from "~/services/api";

import useDarkMode from "~/hooks/useDarkMode";

import ChatHeader from "~/Components/Chat/ChatHeader";
import Sidebar from "~/Components/Chat/Sidebar";
import ChatContainer from "~/Components/Chat/ChatContainer";
import useChat from "~/hooks/useChat";

function ChatPage() {
  const [conversationId, setConversationId] = useState(null);
  const { darkMode, toggleDarkMode } = useDarkMode();
  const [openSidebar, setOpenSidebar] = useState(false);

  const { messages, setMessages, loading, handleSend } = useChat({
    conversationId,
    setConversationId,
  });

  const handleSelectConversation = async (id) => {
    setConversationId(id);
    try {
      const response = await api.get(`/conversations/${id}/messages`);

      const formatMessage = response.data.map((message) => ({
        id: message.id,
        role: message.role,
        content: message.content,
        time: new Date(message.created_at).toLocaleTimeString("vi-VN", {
          hour: "2-digit",
          minute: "2-digit",
        }),
      }));

      setMessages(formatMessage);
    } catch (err) {
      console.log(err.response?.data?.detail);
    }
  };

  const handleNewConversation = () => {
    if (messages.length === 0) return;
    setConversationId(null);
    setMessages([]);
  };

  return (
    <div className="lg:grid lg:grid-cols-[287px_1fr] h-auto  dark:bg-black dark:text-white">
      <div className={`${openSidebar ? "block" : "hidden"} lg:block`}>
        <div
          class="fixed inset-0 z-1 bg-gray-800/20 lg:hidden"
          aria-hidden="true"
        ></div>
        <Sidebar
          openSidebar={openSidebar}
          setOpenSidebar={setOpenSidebar}
          conversationId={conversationId}
          onSelectConversation={handleSelectConversation}
          onNewConversation={handleNewConversation}
        />
      </div>
      <div className="h-screen flex flex-col ">
        <ChatHeader
          openSidebar={openSidebar}
          setOpenSidebar={setOpenSidebar}
          darkMode={darkMode}
          toggleDarkMode={toggleDarkMode}
        />
        <ChatContainer
          onSend={handleSend}
          messages={messages}
          loading={loading}
        />
      </div>
    </div>
  );
}

export default ChatPage;
