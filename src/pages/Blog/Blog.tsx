import { useState } from "react";
import BlogPost from "../../components/HomeComponents/BlogPost/BlogPost";
import Pagination from "../../components/Pagination/Pagination";
import StaticHero from "../../components/StaticHero/StaticHero";

const Blog = () => {
  const [page, setPage] = useState(1);
  return (
    <div className="w-full pt-32 p-8  ">
      <div className="w-full  flex items-center justify-between gap-4">
        <StaticHero title1="FROM OUR" title2="BLOG" />
      </div>
      <div className="">
        <BlogPost secondBlogPost />
      </div>
      <div className="p-8 flex justify-center items-center">
        <Pagination
          totalPages={4}
          currentPage={page}
          onPageChange={(p) => setPage(p)}
        />
      </div>
    </div>
  );
};

export default Blog;
