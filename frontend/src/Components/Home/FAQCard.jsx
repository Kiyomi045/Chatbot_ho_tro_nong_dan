import { useState } from "react";

function FAQCard() {
  const [isOpen, setIsOpen] = useState();
  const cropCard = [
    {
      question: "Dùng Mộc có mất phí không?",
      answer:
        "Hiện tại Mộc hoàn toàn miễn phí cho bà con. Bạn chỉ cần tạo tài khoản bằng email để lịch sử hỏi đáp được lưu lại và xem lại khi cần.",
    },
    {
      question: "Mình lớn tuổi, không rành điện thoại thì có dùng được không?",
      answer:
        "Được. Bạn chỉ cần gõ câu hỏi như đang nói chuyện với người quen. Không cần dùng từ chuyên môn, Mộc sẽ hỏi lại những gì còn thiếu.",
    },
    {
      question: "Mộc có thay thế được cán bộ khuyến nông không?",
      answer:
        "Mộc là người bạn đồng hành giúp bạn xử lý nhanh những tình huống thường gặp mỗi ngày. Với những ca bệnh phức tạp, bạn vẫn nên tham khảo thêm cán bộ khuyến nông địa phương.",
    },
    {
      question: "Lịch sử trò chuyện có bị mất không?",
      answer:
        "Không. Lịch sử được lưu theo tài khoản của bạn, nên chỉ cần đăng nhập lại là toàn bộ nội dung cũ vẫn còn nguyên.",
    },
    {
      question: "Thông tin ruộng vườn của mình có được bảo mật không?",
      answer:
        "Có. Mỗi tài khoản chỉ xem được hội thoại của chính mình, nên nội dung bạn chia sẻ không hiển thị cho người dùng khác.",
    },
  ];
  return (
    <div className="  flex flex-col gap-2.5 ">
      {cropCard.map((item, index) => {
        return (
          <div
            key={index}
            className="p-3  bg-green-50 border-2 rounded-[5px] border-green-200"
          >
            <div className="font-semibold flex justify-between items-center">
              <h3>{item.question}</h3>
              <div
                onClick={() => {
                  setIsOpen(isOpen === index ? null : index);
                }}
                className="w-6 h-6 text-center rounded-full bg-primary/65"
              >
                <i
                  className={`${
                    isOpen === index ? "fa-solid fa-minus" : "fa-solid fa-plus"
                  } `}
                ></i>
              </div>
            </div>
            {isOpen === index && <p className="pt-3 ">{item.answer}</p>}
          </div>
        );
      })}
    </div>
  );
}
export default FAQCard;
