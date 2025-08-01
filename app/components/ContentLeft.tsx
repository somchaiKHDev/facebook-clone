import { NextPage } from "next";
import Image from "next/image";

const ContentLeft: NextPage = () => {
  return (
    <div className="relative py-4">
      <div
        className="fixed top-10 left-0 hover:overflow-auto"
        style={{ height: "calc(100vh - 40px)" }}
      >
        <div className="mt-8 flex flex-col gap-2 pl-2">
          <div className="rounded-l-xl p-3 hover:bg-gray-100">
            <div className="items-cente flex h-10 gap-2">
              <Image
                className="ml-auto h-10 w-10 cursor-pointer rounded-full object-cover object-right"
                src="https://scontent.fbkk5-3.fna.fbcdn.net/v/t39.30808-6/525308852_30506651922283463_3030943568651911821_n.jpg?_nc_cat=105&ccb=1-7&_nc_sid=6ee11a&_nc_ohc=gziICuvzlgUQ7kNvwFp8OcZ&_nc_oc=AdmUwzULAckGkkNWKfzbxyfwoZZ59uYBG7hVU7NYpVFAlOC4PIdA-fG_arNNWXkQNGc&_nc_zt=23&_nc_ht=scontent.fbkk5-3.fna&_nc_gid=UihR4Ao-NLaBZyl55q_B-w&oh=00_AfTOHV7PmG0NRz_XJgW4UZX0PV8CpajFbzRdil6v9FMmqA&oe=689289D2"
                alt="user photo"
                width={40}
                height={40}
              />
              <div className="text-md flex h-full w-full cursor-pointer items-center font-bold">
                สมชาย คงทรัพย์
              </div>
            </div>
          </div>
          <div className="rounded-l-xl px-3 py-1.5 hover:bg-gray-100">
            <div className="items-cente flex h-10 gap-2">
              <Image
                className="ml-auto h-10 w-10 cursor-pointer rounded-full object-cover object-right"
                src="https://static.xx.fbcdn.net/rsrc.php/v4/yX/r/w5I9ktz_3Ib.png"
                alt="user photo"
                width={40}
                height={40}
              />
              <div className="text-md flex h-full w-full cursor-pointer items-center font-medium">
                Meta AI
              </div>
            </div>
          </div>
          <div className="rounded-l-xl px-3 py-1.5 hover:bg-gray-100">
            <div className="items-cente flex h-10 gap-2">
              <div
                style={{
                  backgroundImage:
                    "url('https://static.xx.fbcdn.net/rsrc.php/v4/yA/r/FVAeV5GPLIk.png')",
                  backgroundPosition: "0 -333px",
                  backgroundSize: "auto",
                  width: "48px",
                  height: "36px",
                  backgroundRepeat: "no-repeat",
                  display: "inline-block",
                }}
              ></div>
              <div className="text-md flex h-full w-full cursor-pointer items-center font-medium">
                เพื่อน
              </div>
            </div>
          </div>
          <div className="rounded-l-xl px-3 py-1.5 hover:bg-gray-100">
            <div className="items-cente flex h-10 gap-2">
              <Image
                className="ml-auto h-10 w-10 cursor-pointer rounded-full object-cover object-right"
                src="https://static.xx.fbcdn.net/rsrc.php/v4/y5/r/UcI9fM2oUUV.png"
                alt="user photo"
                width={40}
                height={40}
              />
              <div className="text-md flex h-full w-full cursor-pointer items-center font-medium">
                แดชบอร์ดมืออาชีพ
              </div>
            </div>
          </div>
          <div className="rounded-l-xl px-3 py-1.5 hover:bg-gray-100">
            <div className="items-cente flex h-10 gap-2">
              <Image
                className="ml-auto h-10 w-10 cursor-pointer rounded-full object-cover object-right"
                src="https://static.xx.fbcdn.net/rsrc.php/v4/yb/r/eECk3ceTaHJ.png"
                alt="user photo"
                width={40}
                height={40}
              />
              <div className="text-md flex h-full w-full cursor-pointer items-center font-medium">
                ฟีด
              </div>
            </div>
          </div>
          <div className="rounded-l-xl px-3 py-1.5 hover:bg-gray-100">
            <div className="items-cente flex h-10 gap-2">
              <div
                style={{
                  backgroundImage:
                    "url('https://static.xx.fbcdn.net/rsrc.php/v4/yA/r/FVAeV5GPLIk.png')",
                  backgroundPosition: "0 -74px",
                  backgroundSize: "auto",
                  width: "48px",
                  height: "36px",
                  backgroundRepeat: "no-repeat",
                  display: "inline-block",
                }}
              />
              <div className="text-md flex h-full w-full cursor-pointer items-center font-medium">
                กลุ่ม
              </div>
            </div>
          </div>
          <div className="rounded-l-xl px-3 py-1.5 hover:bg-gray-100">
            <div className="items-cente flex h-10 gap-2">
              <div
                style={{
                  backgroundImage:
                    "url('https://static.xx.fbcdn.net/rsrc.php/v4/yA/r/FVAeV5GPLIk.png')",
                  backgroundPosition: "0 -444px",
                  backgroundSize: "auto",
                  width: "48px",
                  height: "36px",
                  backgroundRepeat: "no-repeat",
                  display: "inline-block",
                }}
              />
              <div className="text-md flex h-full w-full cursor-pointer items-center font-medium">
                Marketplace
              </div>
            </div>
          </div>
          <hr className="text-gray-300" />
          <div className="text-md ml-4 font-bold text-gray-500">
            ทางลัดของคุณ
          </div>
          <div className="rounded-l-xl px-3 py-1.5 hover:bg-gray-100">
            <div className="items-cente flex h-10 gap-2">
              <Image
                className="ml-auto h-10 w-10 cursor-pointer rounded-lg object-cover object-right"
                src="https://scontent.fbkk5-1.fna.fbcdn.net/v/t1.6435-9/36432371_2086360851382405_8700423583467307008_n.jpg?stp=c342.0.1365.1365a_cp0_dst-jpg_s50x50_tt6&_nc_cat=109&ccb=1-7&_nc_sid=1760b9&_nc_ohc=ZeBIDRn3-sYQ7kNvwF0MmKv&_nc_oc=AdnEkbLg-6xrsBErXrbBLF7MlO3zQtLVhBDCrr5feTKc1hL6fnRrennUso5IVzAMhyY&_nc_zt=23&_nc_ht=scontent.fbkk5-1.fna&_nc_gid=knFcQ1U6WE79_Kg6FGruhA&oh=00_AfQIkBQeGBaYION-EmLMpRnx0Y5307A3kqjBLPquPl6Iag&oe=68B41D64"
                alt="user photo"
                width={40}
                height={40}
              />
              <div className="text-md flex h-full w-full cursor-pointer items-center font-medium">
                ReactJS Developer Thailand
              </div>
            </div>
          </div>
          <div className="rounded-l-xl px-3 py-1.5 hover:bg-gray-100">
            <div className="items-cente flex h-10 gap-2">
              <Image
                className="ml-auto h-10 w-10 cursor-pointer rounded-lg object-cover object-right"
                src="https://scontent.fbkk5-3.fna.fbcdn.net/v/t1.6435-9/67547239_2838977879449907_389574879734661120_n.jpg?stp=c1536.0.1023.1023a_cp0_dst-jpg_s50x50_tt6&_nc_cat=111&ccb=1-7&_nc_sid=1760b9&_nc_ohc=-WeLFyN5R1oQ7kNvwGS3CHI&_nc_oc=Adn0ns79Xd02WJzH_98W9vvzML9pD55bJn6BJj2qDDy3mJC-Elzbo5WQBPNw5Gio4AE&_nc_zt=23&_nc_ht=scontent.fbkk5-3.fna&_nc_gid=knFcQ1U6WE79_Kg6FGruhA&oh=00_AfS-jj_xRUEN7VzwvVWgppFvrfqL0Cx2gT8U_ohQtYVYGQ&oe=68B405C9"
                alt="user photo"
                width={40}
                height={40}
              />
              <div className="text-md flex h-full w-full cursor-pointer items-center font-medium">
                สมาคมโปรแกรมเมอร์ไทย
              </div>
            </div>
          </div>
          <div className="rounded-l-xl px-3 py-1.5 hover:bg-gray-100">
            <div className="items-cente flex h-10 gap-2">
              <Image
                className="ml-auto h-10 w-10 cursor-pointer rounded-lg object-cover object-right"
                src="https://scontent.fbkk5-3.fna.fbcdn.net/v/t39.30808-6/510555887_1020541596949388_848081866533386843_n.jpg?stp=c128.0.768.768a_cp0_dst-jpg_s50x50_tt6&_nc_cat=105&ccb=1-7&_nc_sid=1760b9&_nc_ohc=fvWKn1GyarUQ7kNvwGE1GW0&_nc_oc=AdlZYxrQvn5JXjwwBDIOsdu64hFVA3cNYmRwLNcC18qh0rICe_vGPg266YTtLz1m5sM&_nc_zt=23&_nc_ht=scontent.fbkk5-3.fna&_nc_gid=knFcQ1U6WE79_Kg6FGruhA&oh=00_AfRw9xNSaOEUECNHZ9fgLLyBLdPth4Y2HbZGcPALA8Lw6g&oe=68928C30"
                alt="user photo"
                width={40}
                height={40}
              />
              <div className="text-md flex h-full w-full cursor-pointer items-center font-medium">
                ว่างป่าว....ไปเที่ยวกัน....??
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContentLeft;
