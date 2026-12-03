import Message from "./Message";

function MessageList({ messages, loading }) {
  return (
    <div className="p-10">
      {messages.map((message) => {
        return <Message key={message.id} message={message} />;
      })}
      {loading && (
        <div className="flex mt-auto self-start items-center gap-2 px-4 py-3">
          <span className="text-sm text-gray-600 dark:text-gray-300">
            Mộc đang suy nghĩ
          </span>

          {/* Ba chấm loading */}
          <div className="flex items-center gap-1">
            {[0, 1, 2].map((item) => (
              <span
                key={item}
                className="w-1.5 h-1.5 rounded-full bg-green-600 animate-bounce"
                style={{
                  animationDelay: `${item * 0.15}s`,
                }}
              />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

export default MessageList;
