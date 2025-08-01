import { NextPage } from "next";
import SectionNavbar from "./components/SectionNavbar";
import ContentPost from "./components/ContentPost";
import ContentLeft from "./components/ContentLeft";
import ContentRight from "./components/ContentRight";

const Page: NextPage = () => {
  return (
    <div>
      <SectionNavbar />
      <div className="mt-14 hidden grid-cols-[300px_auto_300px] gap-x-4 lg:grid">
        <ContentLeft />
        <ContentPost />
        <ContentRight />
      </div>
      <div className="mx-2 mt-14 grid grid-cols-1 gap-x-4 lg:hidden">
        <ContentPost />
      </div>
    </div>
  );
};

export default Page;
