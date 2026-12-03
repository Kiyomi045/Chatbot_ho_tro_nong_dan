function CropCard() {
  const cropCard = [
    {
      image: "/assets/anh_lua.jpg",
      title: "Lúa nước",
      describe: "Từ gieo mạ, đẻ nhánh đến làm đòng và chín",
    },
    {
      image: "/assets/ca_phe.jpg",
      title: "Cà phê",
      describe: "Chăm sóc, tỉa cành và phòng bệnh",
    },
    {
      image: "/assets/chan_nuoi.jpg",
      title: "Chăn nuôi",
      describe: "Thức ăn, chuồng trại và phòng dịch",
    },
  ];

  return (
    <>
      {cropCard.map((item) => {
        return (
          <div className="group w-full border rounded-[5px] border-white hover:border-yellow-300/80">
            <div className="overflow-hidden">
              <img
                className="h-44 w-full object-top transition-transform duration-300 group-hover:scale-105 rounded-t-[5px]"
                src={item.image}
                alt=""
              />
            </div>
            <div className="bg-white p-5 rounded-b-[5px]">
              <h2 className="text-xl font-semibold">{item.title}</h2>
              <p>{item.describe}</p>
            </div>
          </div>
        );
      })}
    </>
  );
}

export default CropCard;
