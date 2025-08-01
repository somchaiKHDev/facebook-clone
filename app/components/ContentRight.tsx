import { NextPage } from "next";
import Image from "next/image";

const users = [
  "สมชาย คงทรัพย์",
  "อรอนงค์ วัฒนกุล",
  "ณัฐพล แสงทอง",
  "พิมพ์ชนก ศรีสุวรรณ",
  "ธนวัฒน์ เกษมสุข",
  "ศิริพร บัวบาน",
  "เจนจิรา ปานทอง",
  "กิตติพงศ์ วรรณา",
  "ชุติมา ยอดรัก",
  "วรพล ศรีสวัสดิ์",
];

const ContentRight: NextPage = () => {
  return (
    <div className="relative py-4">
      <div
        className="fixed top-10 right-0 w-[300px] hover:overflow-auto"
        style={{ height: "calc(100vh - 40px)" }}
      >
        <div className="mt-8 flex flex-col gap-2 pr-2">
          <div className="flex flex-col gap-2">
            <div className="text-md ml-4 font-bold text-gray-500">
              ได้รับการสนับสนุน
            </div>
            <div className="rounded-xl px-3 py-1.5 hover:bg-gray-100">
              <div className="items-cente flex h-40 gap-2">
                <Image
                  className="h-40 w-40 cursor-pointer rounded-md object-cover object-right"
                  src="https://scontent.fbkk5-1.fna.fbcdn.net/v/t45.1600-4/527101879_2197508791137376_6966101243803899048_n.jpg?stp=cp0_dst-jpg_q75_s526x296_spS444_tt6&_nc_cat=109&ccb=1-7&_nc_sid=c02adf&_nc_ohc=7zHgcEXgTl8Q7kNvwFwRtOp&_nc_oc=AdmH2CceXmRSzsujLPPo8VirnwJULnvxRwLPNLMSUSVoFa8E0o5ZHzqiofbNfouSadk&_nc_zt=1&_nc_ht=scontent.fbkk5-1.fna&_nc_gid=hMBXB3rfQYoOpzMGeNZ4ow&oh=00_AfTKxhTj43VX6_qo3a_i5pfc0mBs8XLCsqnuTqfhnwYlIQ&oe=6892DEF6"
                  alt="user photo"
                  width={40}
                  height={40}
                />
                <div>
                  <div className="flex h-full w-full cursor-pointer items-center">
                    <span className="text-md font-medium">
                      🎁 ติดตั้งบนพีซี = 150 USDT
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <hr className="text-gray-300" />
          <div className="text-md ml-4 font-bold text-gray-500">วันเกิด</div>
          <div className="rounded-xl px-3 py-1.5 hover:bg-gray-100">
            <div className="items-cente flex h-10 gap-2">
              <div
                style={{
                  height: "36px",
                  width: "36px",
                  backgroundImage:
                    "url('https://static.xx.fbcdn.net/rsrc.php/v4/yq/r/MKwrVp_7k1D.png')",
                  backgroundPosition: "0 0",
                  backgroundSize: "auto",
                  backgroundRepeat: "no-repeat",
                }}
              ></div>
              <div className="text-md flex h-full w-full cursor-pointer items-center font-medium">
                วันนี้เป็นวันเกิดของคุณ
              </div>
            </div>
          </div>
          <hr className="text-gray-300" />
          <div className="flex justify-between">
            <div className="text-md ml-4 font-bold text-gray-500">
              ผู้ติดต่อ
            </div>
            <div className="flex">
              <button
                type="button"
                className="h-8 w-8 cursor-pointer items-center justify-center rounded-full p-2 text-sm text-gray-500 hover:bg-gray-100"
              >
                <svg
                  className="h-4 w-4 text-gray-800 dark:text-white"
                  aria-hidden="true"
                  xmlns="http://www.w3.org/2000/svg"
                  width="24"
                  height="24"
                  fill="none"
                  viewBox="0 0 24 24"
                >
                  <path
                    stroke="currentColor"
                    strokeLinecap="round"
                    strokeWidth="2"
                    d="m21 21-3.5-3.5M17 10a7 7 0 1 1-14 0 7 7 0 0 1 14 0Z"
                  />
                </svg>
              </button>
              <button
                type="button"
                className="h-8 w-8 cursor-pointer items-center justify-center rounded-full p-2 text-sm text-gray-500 hover:bg-gray-100"
              >
                <svg
                  className="h-4 w-4 text-gray-800 dark:text-white"
                  aria-hidden="true"
                  xmlns="http://www.w3.org/2000/svg"
                  width="24"
                  height="24"
                  fill="none"
                  viewBox="0 0 24 24"
                >
                  <path
                    stroke="currentColor"
                    strokeLinecap="round"
                    strokeWidth="2"
                    d="M6 12h.01m6 0h.01m5.99 0h.01"
                  />
                </svg>
              </button>
            </div>
          </div>
          {users.map((name) => {
            return (
              <div
                className="rounded-xl px-3 py-1.5 hover:bg-gray-100"
                key={name}
              >
                <div className="items-cente flex h-10 gap-2">
                  <Image
                    className="ml-auto h-10 w-10 cursor-pointer rounded-full object-cover object-right"
                    src="https://cdn3.iconfinder.com/data/icons/web-design-and-development-2-6/512/87-1024.png"
                    alt="user photo"
                    width={40}
                    height={40}
                  />
                  <div className="text-md flex h-full w-full cursor-pointer items-center font-medium">
                    {name}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default ContentRight;
