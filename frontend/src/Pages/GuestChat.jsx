import { useState } from "react";

import useDarkMode from "~/hooks/useDarkMode";
import useChat from "~/hooks/useChat";

import ChatHeader from "~/Components/Chat/ChatHeader";
import GuestSidebar from "~/Components/Chat/GuestSidebar";
import ChatContainer from "~/Components/Chat/ChatContainer";

function GuestChat() {
  const [openSidebar, setOpenSidebar] = useState(false);
  const [conversationId, setConversationId] = useState(null);
  const { messages, setMessages, handleSend, loading } = useChat({
    conversationId,
    setConversationId,
  });

  const handleNewConversation = () => {
    if (messages.length === 0) return;
    setConversationId(null);
    setMessages([]);
  };

  const { darkMode, toggleDarkMode } = useDarkMode();
  return (
    <div className="lg:grid lg:grid-cols-[287px_1fr] h-auto  dark:bg-black dark:text-white">
      <div className={`${openSidebar ? "block" : "hidden"} lg:block`}>
        <div
          class="fixed inset-0 z-1 bg-gray-800/20 lg:hidden"
          aria-hidden="true"
        ></div>
        <GuestSidebar
          openSidebar={openSidebar}
          setOpenSidebar={setOpenSidebar}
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
          messages={messages}
          onSend={handleSend}
          loading={loading}
        />
      </div>
    </div>
  );
}

export default GuestChat;
