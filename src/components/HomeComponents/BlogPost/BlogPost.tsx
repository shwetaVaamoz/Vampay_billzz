// import CustomButton from "../../CustomButton/CustomButton";
// import arrow from "../../../assets/arrow.svg";
// import blogimg1 from "../../../assets/blogimg1.svg";
// import blogimg2 from "../../../assets/blogimg2.svg";
// import blogimg3 from "../../../assets/blogimg3.svg";
// import blogimg4 from "../../../assets/blogimg4.svg";
// import type React from "react";
// import ImageCompo from "../../TagComponents/ImageCompo";
// import { useNavigate } from "react-router-dom";

// interface BlogPostProps {
//   secondBlogPost?: boolean;
// }

// const BlogPost: React.FC<BlogPostProps> = ({ secondBlogPost = false }) => {
//   const FirstBlogPost = [
//     {
//       img: blogimg1,
//       blogTitle1: "Jan 12, 2025",
//       blogTitle2: " Recent Developments in the telecom industry.",
//       buttonLabel: "Read More",
//       endIcon: arrow,
//     },
//     {
//       img: blogimg2,
//       blogTitle1: "Jan 12, 2025",
//       blogTitle2: " Recent Developments in the telecom industry.",
//       buttonLabel: "Read More",
//       endIcon: arrow,
//     },
//   ];
//   const SecondBlogPost = [
//     {
//       img: blogimg3,
//       blogTitle1: "Jan 12, 2025",
//       blogTitle2: " Recent Developments in the telecom industry.",
//       buttonLabel: "Read More",
//       endIcon: arrow,
//     },
//     {
//       img: blogimg4,
//       blogTitle1: "Jan 12, 2025",
//       blogTitle2: " Recent Developments in the telecom industry.",
//       buttonLabel: "Read More",
//       endIcon: arrow,
//     },
//   ];

//   const navigate = useNavigate();
//   const handleButtonNavigation = () => {
//     navigate("/blog/blog1");
//   };
//   return (
//     <>
//       <div className="flex w-full flex-col pb-16 items-center justify-between gap-6">
//         <div className=" flex items-center justify-between gap-8">
//           {FirstBlogPost.map((blogItem, idx) => (
//             <div
//               key={idx}
//               className="flex flex-col items-start justify-between gap-4"
//             >
//               <ImageCompo imgSrc={blogItem.img} />
//               <p className="font-normal text-[16px]">{blogItem.blogTitle1}</p>
//               <p className="font-semibold text-[24px]">{blogItem.blogTitle2}</p>
//               <CustomButton
//                 onClick={handleButtonNavigation}
//                 label={blogItem.buttonLabel}
//                 endIcon={blogItem.endIcon}
//                 enableHover
//                 withBorder
//               />
//             </div>
//           ))}
//         </div>
//         {secondBlogPost && (
//           <div className="pt-8 flex w-full flex-col items-center justify-between gap-8">
//             <div className="flex  items-center justify-between gap-8">
//               {SecondBlogPost.map((blogItem, idx) => (
//                 <div
//                   key={idx}
//                   className="flex flex-col items-start justify-between gap-4"
//                 >
//                   <ImageCompo imgSrc={blogItem.img} />
//                   <p className="font-normal text-[16px]">
//                     {blogItem.blogTitle1}
//                   </p>
//                   <p className="font-semibold text-[24px]">
//                     {blogItem.blogTitle2}
//                   </p>
//                   <CustomButton
//                     label={blogItem.buttonLabel}
//                     endIcon={blogItem.endIcon}
//                     enableHover
//                     withBorder
//                   />
//                 </div>
//               ))}
//             </div>
//           </div>
//         )}
//       </div>
//     </>
//   );
// };

// export default BlogPost;


import CustomButton from "../../CustomButton/CustomButton";
import arrow from "../../../assets/arrow.svg";
import blogimg1 from "../../../assets/blogimg1.svg";
import blogimg2 from "../../../assets/blogimg2.svg";
import blogimg3 from "../../../assets/blogimg3.svg";
import blogimg4 from "../../../assets/blogimg4.svg";
import type React from "react";
import ImageCompo from "../../TagComponents/ImageCompo";
import { useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";

interface BlogPostProps {
  secondBlogPost?: boolean;
}

const BlogPost: React.FC<BlogPostProps> = ({ secondBlogPost = false }) => {
  const { t } = useTranslation();
  const navigate = useNavigate();

  const FirstBlogPost = [
    {
      img: blogimg1,
      blogTitle1: t("blogPost.firstPost.date1"),
      blogTitle2: t("blogPost.firstPost.title1"),
      buttonLabel: t("blogPost.firstPost.button"),
      endIcon: arrow,
    },
    {
      img: blogimg2,
      blogTitle1: t("blogPost.firstPost.date2"),
      blogTitle2: t("blogPost.firstPost.title2"),
      buttonLabel: t("blogPost.firstPost.button"),
      endIcon: arrow,
    },
  ];

  const SecondBlogPost = [
    {
      img: blogimg3,
      blogTitle1: t("blogPost.secondPost.date1"),
      blogTitle2: t("blogPost.secondPost.title1"),
      buttonLabel: t("blogPost.secondPost.button"),
      endIcon: arrow,
    },
    {
      img: blogimg4,
      blogTitle1: t("blogPost.secondPost.date2"),
      blogTitle2: t("blogPost.secondPost.title2"),
      buttonLabel: t("blogPost.secondPost.button"),
      endIcon: arrow,
    },
  ];

  const handleButtonNavigation = () => {
    navigate("/blog/blog1");
  };

  const renderBlogItems = (blogArray: typeof FirstBlogPost) =>
    blogArray.map((blogItem, idx) => (
      <div key={idx} className="flex flex-col items-start justify-between gap-4">
        <ImageCompo imgSrc={blogItem.img} />
        <p className="font-normal text-[16px]">{blogItem.blogTitle1}</p>
        <p className="font-semibold text-[24px]">{blogItem.blogTitle2}</p>
        <CustomButton
          onClick={handleButtonNavigation}
          label={blogItem.buttonLabel}
          endIcon={blogItem.endIcon}
          enableHover
          withBorder
        />
      </div>
    ));

  return (
    <div className="flex w-full flex-col  items-center justify-between gap-6">
      <div className="flex items-center justify-between gap-8">
        {renderBlogItems(FirstBlogPost)}
      </div>

      {secondBlogPost && (
        <div className="pt-8 flex w-full flex-col items-center justify-between gap-8">
          <div className="flex items-center justify-between gap-8">
            {renderBlogItems(SecondBlogPost)}
          </div>
        </div>
      )}
    </div>
  );
};

export default BlogPost;
