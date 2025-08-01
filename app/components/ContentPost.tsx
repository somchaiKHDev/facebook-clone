"use client";
import { NextPage } from "next";
import { Card } from "flowbite-react";
import Image from "next/image";
import { BiLike } from "react-icons/bi";
import { BiShare } from "react-icons/bi";
import { BiMessageRounded } from "react-icons/bi";

const ContentPost: NextPage = () => {
  return (
    <div className="flex flex-col items-center">
      <div className="flex max-w-[550px] flex-col gap-4 py-4">
        <Card className="max-w">
          <div className="-m-2 flex flex-col gap-3">
            <div className="flex h-10 items-center gap-2">
              <Image
                className="ml-auto h-10 w-10 cursor-pointer rounded-full object-cover object-right"
                src="https://scontent.fbkk5-3.fna.fbcdn.net/v/t39.30808-6/525308852_30506651922283463_3030943568651911821_n.jpg?_nc_cat=105&ccb=1-7&_nc_sid=6ee11a&_nc_ohc=gziICuvzlgUQ7kNvwFp8OcZ&_nc_oc=AdmUwzULAckGkkNWKfzbxyfwoZZ59uYBG7hVU7NYpVFAlOC4PIdA-fG_arNNWXkQNGc&_nc_zt=23&_nc_ht=scontent.fbkk5-3.fna&_nc_gid=UihR4Ao-NLaBZyl55q_B-w&oh=00_AfTOHV7PmG0NRz_XJgW4UZX0PV8CpajFbzRdil6v9FMmqA&oe=689289D2"
                alt="user photo"
                width={40}
                height={40}
              />
              <div className="text-md flex h-full w-full cursor-pointer items-center rounded-3xl bg-gray-200 px-4 text-gray-500">
                คุณคิดอะไรอยู่...
              </div>
            </div>
            <hr className="text-gray-300" />
            <div>
              <div className="mx-auto grid h-full max-w-lg grid-cols-3 gap-x-2 font-medium">
                <button
                  type="button"
                  className="group flex cursor-pointer items-center justify-center gap-2 p-2 hover:bg-gray-50 dark:hover:bg-gray-800"
                >
                  <Image
                    src="https://static.xx.fbcdn.net/rsrc.php/v4/yr/r/c0dWho49-X3.png"
                    alt="c0dWho49"
                    width={36}
                    height={36}
                  />
                  <span className="text-sm text-gray-500 group-hover:text-blue-600 dark:text-gray-400 dark:group-hover:text-blue-500">
                    วีดีโอถ่ายทอดสด
                  </span>
                </button>
                <button
                  type="button"
                  className="group flex cursor-pointer items-center justify-center gap-2 p-2 hover:bg-gray-50 dark:hover:bg-gray-800"
                >
                  <Image
                    src="https://static.xx.fbcdn.net/rsrc.php/v4/y7/r/Ivw7nhRtXyo.png"
                    alt="Ivw7nhRtXyo"
                    width={36}
                    height={36}
                  />
                  <span className="text-sm text-gray-500 group-hover:text-blue-600 dark:text-gray-400 dark:group-hover:text-blue-500">
                    รูภาพ / วีดีโอ
                  </span>
                </button>
                <button
                  type="button"
                  className="group flex cursor-pointer items-center justify-center gap-2 p-2 hover:bg-gray-50 dark:hover:bg-gray-800"
                >
                  <Image
                    src="https://static.xx.fbcdn.net/rsrc.php/v4/y-/r/t2NS5_5UwDb.png"
                    alt="t2NS5_5UwDb"
                    width={36}
                    height={36}
                  />
                  <span className="text-sm text-gray-500 group-hover:text-blue-600 dark:text-gray-400 dark:group-hover:text-blue-500">
                    คลิป
                  </span>
                </button>
              </div>
            </div>
          </div>
        </Card>

        <Card
          className="max-w"
          renderImage={() => (
            <>
              <div className="flex justify-between p-4">
                <div className="flex gap-3">
                  <Image
                    className="h-10 w-10 cursor-pointer rounded-full object-cover object-right"
                    src="https://scontent.fbkk5-3.fna.fbcdn.net/v/t39.30808-6/525308852_30506651922283463_3030943568651911821_n.jpg?_nc_cat=105&ccb=1-7&_nc_sid=6ee11a&_nc_ohc=gziICuvzlgUQ7kNvwFp8OcZ&_nc_oc=AdmUwzULAckGkkNWKfzbxyfwoZZ59uYBG7hVU7NYpVFAlOC4PIdA-fG_arNNWXkQNGc&_nc_zt=23&_nc_ht=scontent.fbkk5-3.fna&_nc_gid=UihR4Ao-NLaBZyl55q_B-w&oh=00_AfTOHV7PmG0NRz_XJgW4UZX0PV8CpajFbzRdil6v9FMmqA&oe=689289D2"
                    alt="user photo"
                    width={40}
                    height={40}
                  />
                  <div className="flex flex-col">
                    <div className="font-medium">Somchai Khongsap</div>
                    <div className="text-xs">8:00 น.</div>
                  </div>
                </div>
                <div className="flex gap-2">
                  <button
                    type="button"
                    className="h-10 w-10 cursor-pointer items-center justify-center rounded-full p-2 text-sm text-gray-500 hover:bg-gray-100"
                  >
                    <svg
                      className="h-6 w-6 text-gray-800 dark:text-white"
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
                  <button
                    type="button"
                    className="h-10 w-10 cursor-pointer items-center justify-center rounded-full p-2 text-sm text-gray-500 hover:bg-gray-100"
                  >
                    <svg
                      className="h-6 w-6 text-gray-800 dark:text-white"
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
                        strokeLinejoin="round"
                        strokeWidth="2"
                        d="M6 18 17.94 6M18 18 6.06 6"
                      />
                    </svg>
                  </button>
                </div>
              </div>
              <Image
                layout="responsive"
                width={500}
                height={500}
                src="/img-1.jpg"
                alt="image 1"
              />
            </>
          )}
        >
          <div className="-m-4">
            <div className="mb-2 flex justify-between">
              <div className="flex items-center gap-2">
                <Image
                  src="data:image/svg+xml,%3Csvg fill='none' xmlns='http://www.w3.org/2000/svg' viewBox='0 0 16 16'%3E%3Cpath d='M16.0001 7.9996c0 4.418-3.5815 7.9996-7.9995 7.9996S.001 12.4176.001 7.9996 3.5825 0 8.0006 0C12.4186 0 16 3.5815 16 7.9996Z' fill='url(%23paint0_linear_15251_63610)'/%3E%3Cpath d='M16.0001 7.9996c0 4.418-3.5815 7.9996-7.9995 7.9996S.001 12.4176.001 7.9996 3.5825 0 8.0006 0C12.4186 0 16 3.5815 16 7.9996Z' fill='url(%23paint1_radial_15251_63610)'/%3E%3Cpath d='M16.0001 7.9996c0 4.418-3.5815 7.9996-7.9995 7.9996S.001 12.4176.001 7.9996 3.5825 0 8.0006 0C12.4186 0 16 3.5815 16 7.9996Z' fill='url(%23paint2_radial_15251_63610)' fill-opacity='.5'/%3E%3Cpath d='M7.3014 3.8662a.6974.6974 0 0 1 .6974-.6977c.6742 0 1.2207.5465 1.2207 1.2206v1.7464a.101.101 0 0 0 .101.101h1.7953c.992 0 1.7232.9273 1.4917 1.892l-.4572 1.9047a2.301 2.301 0 0 1-2.2374 1.764H6.9185a.5752.5752 0 0 1-.5752-.5752V7.7384c0-.4168.097-.8278.2834-1.2005l.2856-.5712a3.6878 3.6878 0 0 0 .3893-1.6509l-.0002-.4496ZM4.367 7a.767.767 0 0 0-.7669.767v3.2598a.767.767 0 0 0 .767.767h.767a.3835.3835 0 0 0 .3835-.3835V7.3835A.3835.3835 0 0 0 5.134 7h-.767Z' fill='%23fff'/%3E%3Cdefs%3E%3CradialGradient id='paint1_radial_15251_63610' cx='0' cy='0' r='1' gradientUnits='userSpaceOnUse' gradientTransform='rotate(90 .0005 8) scale(7.99958)'%3E%3Cstop offset='.5618' stop-color='%230866FF' stop-opacity='0'/%3E%3Cstop offset='1' stop-color='%230866FF' stop-opacity='.1'/%3E%3C/radialGradient%3E%3CradialGradient id='paint2_radial_15251_63610' cx='0' cy='0' r='1' gradientUnits='userSpaceOnUse' gradientTransform='rotate(45 -4.5257 10.9237) scale(10.1818)'%3E%3Cstop offset='.3143' stop-color='%2302ADFC'/%3E%3Cstop offset='1' stop-color='%2302ADFC' stop-opacity='0'/%3E%3C/radialGradient%3E%3ClinearGradient id='paint0_linear_15251_63610' x1='2.3989' y1='2.3999' x2='13.5983' y2='13.5993' gradientUnits='userSpaceOnUse'%3E%3Cstop stop-color='%2302ADFC'/%3E%3Cstop offset='.5' stop-color='%230866FF'/%3E%3Cstop offset='1' stop-color='%232B7EFF'/%3E%3C/linearGradient%3E%3C/defs%3E%3C/svg%3E"
                  alt="ssss"
                  className="h-5 w-5"
                  width={20}
                  height={20}
                />
                <div className="cursor-pointer text-sm font-normal hover:underline">
                  12
                </div>
              </div>
              <div className="flex items-center gap-2">
                <svg
                  className="h-4 w-4 cursor-pointer text-gray-800 dark:text-white"
                  aria-hidden="true"
                  xmlns="http://www.w3.org/2000/svg"
                  width="24"
                  height="24"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    fillRule="evenodd"
                    d="M4 3a1 1 0 0 0-1 1v8a1 1 0 0 0 1 1h1v2a1 1 0 0 0 1.707.707L9.414 13H15a1 1 0 0 0 1-1V4a1 1 0 0 0-1-1H4Z"
                    clipRule="evenodd"
                  />
                  <path
                    fillRule="evenodd"
                    d="M8.023 17.215c.033-.03.066-.062.098-.094L10.243 15H15a3 3 0 0 0 3-3V8h2a1 1 0 0 1 1 1v8a1 1 0 0 1-1 1h-1v2a1 1 0 0 1-1.707.707L14.586 18H9a1 1 0 0 1-.977-.785Z"
                    clipRule="evenodd"
                  />
                </svg>
                <svg
                  className="h-4 w-4 cursor-pointer text-gray-800 dark:text-white"
                  aria-hidden="true"
                  xmlns="http://www.w3.org/2000/svg"
                  width="24"
                  height="24"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    fillRule="evenodd"
                    d="M14.516 6.743c-.41-.368-.443-1-.077-1.41a.99.99 0 0 1 1.405-.078l5.487 4.948.007.006A2.047 2.047 0 0 1 22 11.721a2.06 2.06 0 0 1-.662 1.51l-5.584 5.09a.99.99 0 0 1-1.404-.07 1.003 1.003 0 0 1 .068-1.412l5.578-5.082a.05.05 0 0 0 .015-.036.051.051 0 0 0-.015-.036l-5.48-4.942Zm-6.543 9.199v-.42a4.168 4.168 0 0 0-2.715 2.415c-.154.382-.44.695-.806.88a1.683 1.683 0 0 1-2.167-.571 1.705 1.705 0 0 1-.279-1.092V15.88c0-3.77 2.526-7.039 5.967-7.573V7.57a1.957 1.957 0 0 1 .993-1.838 1.931 1.931 0 0 1 2.153.184l5.08 4.248a.646.646 0 0 1 .012.011l.011.01a2.098 2.098 0 0 1 .703 1.57 2.108 2.108 0 0 1-.726 1.59l-5.08 4.25a1.933 1.933 0 0 1-2.929-.614 1.957 1.957 0 0 1-.217-1.04Z"
                    clipRule="evenodd"
                  />
                </svg>
              </div>
            </div>
            <hr className="text-gray-300" />
            <div className="mt-1">
              <div className="mx-auto grid h-full max-w-lg grid-cols-3 gap-x-2 font-medium">
                <button
                  type="button"
                  className="group flex cursor-pointer items-center justify-center gap-2 p-2 hover:bg-gray-50 dark:hover:bg-gray-800"
                >
                  <BiLike className="h-5 w-5 text-gray-500" />
                  <span className="text-sm text-gray-500">ถูกใจ</span>
                </button>
                <button
                  type="button"
                  className="group flex cursor-pointer items-center justify-center gap-2 p-2 hover:bg-gray-50 dark:hover:bg-gray-800"
                >
                  <BiMessageRounded className="h-5 w-5 -scale-x-100 transform text-gray-500" />
                  <span className="text-sm text-gray-500">แสดงความคิดเห็น</span>
                </button>
                <button
                  type="button"
                  className="group flex cursor-pointer items-center justify-center gap-2 p-2 hover:bg-gray-50 dark:hover:bg-gray-800"
                >
                  <BiShare className="h-5 w-5 -scale-x-100 transform text-gray-500" />
                  <span className="text-sm text-gray-500">เเชร์</span>
                </button>
              </div>
            </div>
          </div>
        </Card>
        {/*  */}
        <Card
          className="max-w"
          renderImage={() => (
            <>
              <div className="flex justify-between p-4">
                <div className="flex gap-3">
                  <Image
                    className="h-10 w-10 cursor-pointer rounded-full object-cover object-right"
                    src="https://scontent.fbkk5-3.fna.fbcdn.net/v/t39.30808-6/525308852_30506651922283463_3030943568651911821_n.jpg?_nc_cat=105&ccb=1-7&_nc_sid=6ee11a&_nc_ohc=gziICuvzlgUQ7kNvwFp8OcZ&_nc_oc=AdmUwzULAckGkkNWKfzbxyfwoZZ59uYBG7hVU7NYpVFAlOC4PIdA-fG_arNNWXkQNGc&_nc_zt=23&_nc_ht=scontent.fbkk5-3.fna&_nc_gid=UihR4Ao-NLaBZyl55q_B-w&oh=00_AfTOHV7PmG0NRz_XJgW4UZX0PV8CpajFbzRdil6v9FMmqA&oe=689289D2"
                    alt="user photo"
                    width={40}
                    height={40}
                  />
                  <div className="flex flex-col">
                    <div className="font-medium">Somchai Khongsap</div>
                    <div className="text-xs">8:00 น.</div>
                  </div>
                </div>
                <div className="flex gap-2">
                  <button
                    type="button"
                    className="h-10 w-10 cursor-pointer items-center justify-center rounded-full p-2 text-sm text-gray-500 hover:bg-gray-100"
                  >
                    <svg
                      className="h-6 w-6 text-gray-800 dark:text-white"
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
                  <button
                    type="button"
                    className="h-10 w-10 cursor-pointer items-center justify-center rounded-full p-2 text-sm text-gray-500 hover:bg-gray-100"
                  >
                    <svg
                      className="h-6 w-6 text-gray-800 dark:text-white"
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
                        strokeLinejoin="round"
                        strokeWidth="2"
                        d="M6 18 17.94 6M18 18 6.06 6"
                      />
                    </svg>
                  </button>
                </div>
              </div>
              <div className="px-4 pb-2 text-sm">
                <p>
                  ซีรีส์ Peacemaker ซีซัน 2 ที่นำแสดงโดย John Cena
                  ได้ปล่อยตัวอย่างใหม่ออกมาแล้ว โดยใช้เพลง &apos;Road to
                  Nowhere&apos; ของเจ้าชายแห่งรัตติกาลผู้ล่วงลับ Ozzy Osbourne
                  เป็นเพลงประกอบ
                </p>
                <p>
                  &apos;Road to Nowhere&apos; เป็นแทร็กจากอัลบั้ม No More Tears
                  (1991) และนี่เป็นอีกครั้งที่ซีรีส์นี้ใช้เพลงคลาสสิกร็อก/เมทัล
                  เช่นเดียวกับซีซันแรกที่เคยใช้เพลง &apos;Home Sweet Home&apos;
                  ของ Mötley Crüe ในฉากสำคัญของเรื่อง
                </p>
                <p>
                  ตัวอย่างใหม่ของ Peacemaker ซีซัน 2 เผยให้เห็น Christopher
                  Smith (John Cena) เดินทางไปยังมิติคู่ขนาน
                  โดยซีซันนี้จะเป็นส่วนหนึ่งของ DC Universe
                  และต่อเนื่องจากภาพยนตร์ Superman ที่เพิ่งเข้าฉาย ซีรีส์
                  Peacemaker ซีซัน 2 มีกำหนดเปิดตัวในวันที่ 21 สิงหาคม ทาง HBO
                  Max
                </p>
              </div>
              <Image
                layout="responsive"
                width={500}
                height={500}
                src="/img-2.jpg"
                alt="image 2"
              />
            </>
          )}
        >
          <div className="-m-4">
            <div className="mb-2 flex justify-between">
              <div className="flex items-center gap-2">
                <Image
                  src="data:image/svg+xml,%3Csvg fill='none' xmlns='http://www.w3.org/2000/svg' viewBox='0 0 16 16'%3E%3Cpath d='M16.0001 7.9996c0 4.418-3.5815 7.9996-7.9995 7.9996S.001 12.4176.001 7.9996 3.5825 0 8.0006 0C12.4186 0 16 3.5815 16 7.9996Z' fill='url(%23paint0_linear_15251_63610)'/%3E%3Cpath d='M16.0001 7.9996c0 4.418-3.5815 7.9996-7.9995 7.9996S.001 12.4176.001 7.9996 3.5825 0 8.0006 0C12.4186 0 16 3.5815 16 7.9996Z' fill='url(%23paint1_radial_15251_63610)'/%3E%3Cpath d='M16.0001 7.9996c0 4.418-3.5815 7.9996-7.9995 7.9996S.001 12.4176.001 7.9996 3.5825 0 8.0006 0C12.4186 0 16 3.5815 16 7.9996Z' fill='url(%23paint2_radial_15251_63610)' fill-opacity='.5'/%3E%3Cpath d='M7.3014 3.8662a.6974.6974 0 0 1 .6974-.6977c.6742 0 1.2207.5465 1.2207 1.2206v1.7464a.101.101 0 0 0 .101.101h1.7953c.992 0 1.7232.9273 1.4917 1.892l-.4572 1.9047a2.301 2.301 0 0 1-2.2374 1.764H6.9185a.5752.5752 0 0 1-.5752-.5752V7.7384c0-.4168.097-.8278.2834-1.2005l.2856-.5712a3.6878 3.6878 0 0 0 .3893-1.6509l-.0002-.4496ZM4.367 7a.767.767 0 0 0-.7669.767v3.2598a.767.767 0 0 0 .767.767h.767a.3835.3835 0 0 0 .3835-.3835V7.3835A.3835.3835 0 0 0 5.134 7h-.767Z' fill='%23fff'/%3E%3Cdefs%3E%3CradialGradient id='paint1_radial_15251_63610' cx='0' cy='0' r='1' gradientUnits='userSpaceOnUse' gradientTransform='rotate(90 .0005 8) scale(7.99958)'%3E%3Cstop offset='.5618' stop-color='%230866FF' stop-opacity='0'/%3E%3Cstop offset='1' stop-color='%230866FF' stop-opacity='.1'/%3E%3C/radialGradient%3E%3CradialGradient id='paint2_radial_15251_63610' cx='0' cy='0' r='1' gradientUnits='userSpaceOnUse' gradientTransform='rotate(45 -4.5257 10.9237) scale(10.1818)'%3E%3Cstop offset='.3143' stop-color='%2302ADFC'/%3E%3Cstop offset='1' stop-color='%2302ADFC' stop-opacity='0'/%3E%3C/radialGradient%3E%3ClinearGradient id='paint0_linear_15251_63610' x1='2.3989' y1='2.3999' x2='13.5983' y2='13.5993' gradientUnits='userSpaceOnUse'%3E%3Cstop stop-color='%2302ADFC'/%3E%3Cstop offset='.5' stop-color='%230866FF'/%3E%3Cstop offset='1' stop-color='%232B7EFF'/%3E%3C/linearGradient%3E%3C/defs%3E%3C/svg%3E"
                  alt="dsds"
                  className="h-5 w-5"
                  width={20}
                  height={20}
                />
                <div className="cursor-pointer text-sm font-normal hover:underline">
                  580
                </div>
              </div>
              <div className="flex items-center gap-2">
                <svg
                  className="h-4 w-4 cursor-pointer text-gray-800 dark:text-white"
                  aria-hidden="true"
                  xmlns="http://www.w3.org/2000/svg"
                  width="24"
                  height="24"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    fillRule="evenodd"
                    d="M4 3a1 1 0 0 0-1 1v8a1 1 0 0 0 1 1h1v2a1 1 0 0 0 1.707.707L9.414 13H15a1 1 0 0 0 1-1V4a1 1 0 0 0-1-1H4Z"
                    clipRule="evenodd"
                  />
                  <path
                    fillRule="evenodd"
                    d="M8.023 17.215c.033-.03.066-.062.098-.094L10.243 15H15a3 3 0 0 0 3-3V8h2a1 1 0 0 1 1 1v8a1 1 0 0 1-1 1h-1v2a1 1 0 0 1-1.707.707L14.586 18H9a1 1 0 0 1-.977-.785Z"
                    clipRule="evenodd"
                  />
                </svg>
                <svg
                  className="h-4 w-4 cursor-pointer text-gray-800 dark:text-white"
                  aria-hidden="true"
                  xmlns="http://www.w3.org/2000/svg"
                  width="24"
                  height="24"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    fillRule="evenodd"
                    d="M14.516 6.743c-.41-.368-.443-1-.077-1.41a.99.99 0 0 1 1.405-.078l5.487 4.948.007.006A2.047 2.047 0 0 1 22 11.721a2.06 2.06 0 0 1-.662 1.51l-5.584 5.09a.99.99 0 0 1-1.404-.07 1.003 1.003 0 0 1 .068-1.412l5.578-5.082a.05.05 0 0 0 .015-.036.051.051 0 0 0-.015-.036l-5.48-4.942Zm-6.543 9.199v-.42a4.168 4.168 0 0 0-2.715 2.415c-.154.382-.44.695-.806.88a1.683 1.683 0 0 1-2.167-.571 1.705 1.705 0 0 1-.279-1.092V15.88c0-3.77 2.526-7.039 5.967-7.573V7.57a1.957 1.957 0 0 1 .993-1.838 1.931 1.931 0 0 1 2.153.184l5.08 4.248a.646.646 0 0 1 .012.011l.011.01a2.098 2.098 0 0 1 .703 1.57 2.108 2.108 0 0 1-.726 1.59l-5.08 4.25a1.933 1.933 0 0 1-2.929-.614 1.957 1.957 0 0 1-.217-1.04Z"
                    clipRule="evenodd"
                  />
                </svg>
              </div>
            </div>
            <hr className="text-gray-300" />
            <div className="mt-1">
              <div className="mx-auto grid h-full max-w-lg grid-cols-3 gap-x-2 font-medium">
                <button
                  type="button"
                  className="group flex cursor-pointer items-center justify-center gap-2 p-2 hover:bg-gray-50 dark:hover:bg-gray-800"
                >
                  <BiLike className="h-5 w-5 text-gray-500" />
                  <span className="text-sm text-gray-500">ถูกใจ</span>
                </button>
                <button
                  type="button"
                  className="group flex cursor-pointer items-center justify-center gap-2 p-2 hover:bg-gray-50 dark:hover:bg-gray-800"
                >
                  <BiMessageRounded className="h-5 w-5 -scale-x-100 transform text-gray-500" />
                  <span className="text-sm text-gray-500">แสดงความคิดเห็น</span>
                </button>
                <button
                  type="button"
                  className="group flex cursor-pointer items-center justify-center gap-2 p-2 hover:bg-gray-50 dark:hover:bg-gray-800"
                >
                  <BiShare className="h-5 w-5 -scale-x-100 transform text-gray-500" />
                  <span className="text-sm text-gray-500">เเชร์</span>
                </button>
              </div>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
};

export default ContentPost;
