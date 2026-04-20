import type React from "react";
import Slider from "react-slick";
import ImageCompo from "../TagComponents/ImageCompo";
import testimoniallogo from "../../assets/testimoniallogo.svg";
import testimonialcharacter1 from "../../assets/testimonialcharacter1.svg";
import testimonialcharacter2 from "../../assets/testimonialcharacter2.svg";
import testimonialcharacter3 from "../../assets/testimonialcharacter3.svg";

import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

interface TestimonialProps {
  logo?: string;
  character?: string;
  name?: string;
  role?: string;
  description?: string;
}

const Testimonial: React.FC = () => {
  let testimonial: TestimonialProps[] = [
    {
      logo: testimoniallogo,
      character: testimonialcharacter1,
      name: "Amit Sharma",
      role: "Business Owner",
      description:
        "What I appreciate most about Billzz is the convenience it offers daily. I can manage multiple payments like rent, mobile, and utilities without switching apps. It saves time, reduces effort, and makes the entire experience simple and stress-free for me.",
    },
    {
      logo: testimoniallogo,
      character: testimonialcharacter2,
      name: "Sneha Iyer",
      role: "Freelancer",
      description:
        "Paying bills used to be time-consuming, but Billzz has changed that for me. The app is easy to use and payments are processed instantly without delays or failures. It gives me confidence knowing all my transactions are secure and completed without any issues.",
    },
    {
      logo: testimoniallogo,
      character: testimonialcharacter3,
      name: "Rohan Mehta",
      role: "Working Professional",
      description:
        "Billzz has completely simplified the way I manage my monthly payments. From mobile recharge to electricity and DTH bills, everything is handled in one place without any hassle. The process is smooth, quick, and reliable every single time I use it.",
    },
  ];

  if (testimonial.length < 4) {
    const cloneTimes = Math.ceil(4 / testimonial.length);
    testimonial = Array(cloneTimes).fill(testimonial).flat().slice(0, 4);
  }

  const settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 3,
    slidesToScroll: 1,
    centerMode: true,
    centerPadding: "0px",
    arrows: false,
    appendDots: (dots: any) => (
      <div className="mt-6">
        <ul className="flex justify-center gap-2"> {dots} </ul>
      </div>
    ),
  };

  return (
    <div className="w-full p-8 px-8">
      <Slider {...settings}>
        {testimonial.map((item, index) => (
          <div key={index} className="p-4">
            <div className="rounded-[60px] p-8 shadow-md flex flex-col gap-8 bg-background w-[390px] h-[438px] transition-transform duration-300">
              <div className="flex flex-col gap-8">
                <ImageCompo imgSrc={item.logo} className="w-[130px]" />
                <p className="text-18-normal">{item.description}</p>
              </div>

              <div className="flex gap-6">
                <ImageCompo imgSrc={item.character} />
                <div className="flex flex-col">
                  <p className="text-18-semibold">{item.name}</p>
                  <p className="text-18-normal">{item.role}</p>
                </div>
              </div>
            </div>
          </div>
        ))}
      </Slider>
    </div>
  );
};

export default Testimonial;
