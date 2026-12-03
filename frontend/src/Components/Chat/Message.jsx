import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

function Message({ message }) {
  const isUser = message.role === "user";
  return (
    <div>
      {isUser && (
        <div className="flex flex-col justify-end items-end mb-5">
          <div className="p-3 bg-primary inline-block rounded-xl text-white dark:text-black">
            {message.content}
          </div>
          <span className="pt-1">{message.time}</span>
        </div>
      )}
      {!isUser && (
        <div className="flex justify-start items-start gap-3 max-w-xl mb-5 ">
          <span className="inline-block py-2.5 px-3 bg-green-100 rounded-xl text-[16px] text-primary dark:text-green-400 dark:bg-green-800 ">
            <i className="fa-solid fa-seedling "></i>
          </span>
          <div>
            <div className="p-3 bg-light rounded-xl dark:bg-dark dark:text-white max-w-full">
              <div className="text-[15px] leading-7 break-words">
                <ReactMarkdown
                  remarkPlugins={[remarkGfm]}
                  components={{
                    p: ({ children }) => (
                      <p className="mb-3 last:mb-0">{children}</p>
                    ),

                    strong: ({ children }) => (
                      <strong className="font-bold">{children}</strong>
                    ),

                    ol: ({ children }) => (
                      <ol className="list-decimal pl-6 space-y-2">
                        {children}
                      </ol>
                    ),

                    ul: ({ children }) => (
                      <ul className="list-disc pl-6 mb-3 space-y-2">
                        {children}
                      </ul>
                    ),

                    li: ({ children }) => <li className="pl-1">{children}</li>,

                    h3: ({ children }) => (
                      <h3 className="font-bold text-base mt-4 mb-2">
                        {children}
                      </h3>
                    ),
                  }}
                >
                  {message.content}
                </ReactMarkdown>
              </div>
            </div>
            <span className="pt-1">{message.time}</span>
          </div>
        </div>
      )}
    </div>
  );
}
export default Message;
