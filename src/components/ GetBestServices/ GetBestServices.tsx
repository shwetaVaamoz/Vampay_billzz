import GetBestServicesDynamic from "../GetBestServicesDynamic/GetBestServicesDynamic";
import HappyUsers from "../HappyUsers/HappyUsers";

const GetBestServices = () => {
  return (
    <>
      <div className="flex  ">
        <div className="sticky   border-t-2 border-b-2 w-full pt-28">
          <p className="text-64-semibold">GET BEST</p>
          <p className="text-64-normal">SERVICES</p>
          <div className="flex flex-col   items-start">
            <HappyUsers />
            <p className="text-32-semibold">80,000</p>
            <p className="text-18-normal">Our Happy Customers</p>
          </div>
        </div>
        <div className="border-t-2 border-b-2 border-l-2 no-scrollbar overflow-y-scroll h-screen w-full ">
          <div className="flex flex-col items-start">
            <GetBestServicesDynamic />
          </div>
        </div>
      </div>
    </>
  );
};

export default GetBestServices;
