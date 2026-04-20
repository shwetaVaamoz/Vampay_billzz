import ImageCompo from "../../components/TagComponents/ImageCompo";
import TitleHeading from "../../components/TitleHeading/TitleHeading";
import blogimgexpanded from "../../assets/blogimgexpanded.svg";
import CustomButton from "../../components/CustomButton/CustomButton";
import arrow from "../../assets/arrow.svg";

const BlogPostButton = () => {
  const BlogPostButtonDetails = [
    {
      img: blogimgexpanded,
      date: "Jan 12, 2025",
      title: "Recent Developments in the telecom industry.",
      description:
      "The telecom industry is rapidly evolving with new technologies, improved infrastructure, and increasing demand for seamless connectivity. With the rise of 5G networks and digital services, mobile users now expect faster speeds, better coverage, and uninterrupted access to essential services. At the same time, telecom providers are introducing more flexible and data-rich plans to meet growing consumer needs. This shift has made mobile recharges more dynamic, giving users a wider range of options tailored to their usage and preferences. Digital payment platforms play a key role in this ecosystem by enabling quick and hassle free recharges. With instant processing and secure transactions, users can stay connected without delays or complications. As the industry continues to innovate, the focus remains on improving user experience, expanding accessibility, and making everyday services more efficient and reliable.",
      comments: [
        {
          indiviualName: "Suraj Chopra",
          dateTime: "17 Jan, 2025, 7:30pm",
          comments:
          "The improvements in telecom services have made recharges much easier and faster. Having everything available digitally really saves time and effort.",
        },
        {
          indiviualName: "Parth Patel",
          dateTime: "17 Jan, 2025, 7:30pm",
          comments:
          "With better plans and faster networks, managing mobile expenses has become more convenient. Seamless payment options make the experience even smoother.",
        },
      ],
    },
  ];
  return (
    <div className="w-full p-8">
      <div className=" flex pt-20">
        <TitleHeading headTag="FROM OUR " subHeadTag="BLOG" isButton={false} />
      </div>
      {BlogPostButtonDetails.map((items, idx) => (
        <div className="p-4">
          <div key={idx} className="flex flex-col gap-6 p-2">
            <ImageCompo imgSrc={items.img} />
            <p className="text-16-normal">{items.date}</p>
            <p className="text-24-semibold">{items.title}</p>
            <p className="text-16-normal">{items.description}</p>
          </div>
          <div className="flex flex-col gap-6 pt-8 p-2">
            <p className="text-24-semibold">
              Comments ({items.comments.length})
            </p>
            {items.comments.map((com, index) => (
              <div key={index} className="flex flex-col gap-2">
                <p className="text-18-bold">{com.indiviualName}</p>
                <p className="text-18-normal">{com.dateTime}</p>
                <p className="text-16-normal">{com.comments}</p>
              </div>
            ))}
          </div>
        </div>
      ))}
      <div className="p-8 flex flex-col">
        <h1 className="text-24-semibold">LEAVE A REPLY</h1>
        <div className=" flex items-center flex-col gap-4">
          <div className="w-full flex pt-4 gap-4">
            <div className="flex flex-col  w-full items-start justify-between">
              <label id="enterName">Full Name</label>
              <input
                className="border-2 p-2 w-full rounded-lg"
                type="text"
                placeholder="Enter Name"
                id="EnterName"
              />
            </div>
            <div className="flex flex-col  w-full items-start justify-between">
              <label>Email Address</label>
              <input
                className="border-2 p-2 w-full rounded-lg "
                type="text"
                placeholder="Enter Email ID"
              />
            </div>
          </div>
          <div className="flex  flex-col w-full">
            <label>Message</label>
            <textarea
              className="border-2 p-3 leading-7 h-40 rounded-lg  "
              placeholder="Type your message here"
            />
          </div>
          <div className="flex items-center p-10">
            <CustomButton
              label="Submit Now"
              endIcon={arrow}
              className="bg-[#C9FF53]"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default BlogPostButton;
