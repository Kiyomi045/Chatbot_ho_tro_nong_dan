import ChatWelcome from "~/Components/Chat/ChatWelcome";
import SuggestionCard from "~/Components/Chat/SuggestionCard";
import ChatInput from "~/Components/Chat/ChatInput";
import MessageList from "~/Components/Chat/MessagList";

function ChatContainer({ messages, onSend, loading }) {
  return (
    <>
      <div className="mx-3 min-h-0 flex-1 ">
        <div className="moc-scroll h-full">
          <div className="max-w-7xl mx-auto ">
            {messages.length ? (
              <MessageList messages={messages} />
            ) : (
              <div className="flex flex-col items-center">
                <ChatWelcome />
                {/* <SuggestionCard /> */}
              </div>
            )}
          </div>
        </div>
      </div>
      <ChatInput onSend={onSend} loading={loading} />
    </>
  );
}

export default ChatContainer;
