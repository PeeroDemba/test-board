"use client";

import { ChevronsUpDown, Search, TextAlignJustify, X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const [toggle, setToggle] = useState(false);
  const [mobileToggle, setMobileToggle] = useState(false);

  const tabs = [
    {
      name: "Home",
      path: "/",
      icon: (
        <Image src="/images/home-04.svg" alt="Home" width={18} height={18} />
      ),
      activeIcon: (
        <Image src="/images/home-02.svg" alt="Home" width={18} height={18} />
      ),
    },
    {
      name: "Capital",
      path: "/capital",
      icon: (
        <Image
          src="/images/money-receive-circle.svg"
          alt="Capital"
          width={18}
          height={18}
        />
      ),
      activeIcon: null,
    },
    {
      name: "Operations",
      path: "/operations",
      icon: (
        <Image
          src="/images/analysis-text-link.svg"
          alt="Operations"
          width={18}
          height={18}
        />
      ),
      activeIcon: null,
    },
    {
      name: "Cap Table",
      path: "/cap-table",
      icon: (
        <Image
          src="/images/pie-chart.svg"
          alt="Cap Table"
          width={18}
          height={18}
        />
      ),
      activeIcon: null,
    },
    {
      name: "Regulatory",
      path: "/regulatory",
      icon: (
        <Image
          src="/images/file-01.svg"
          alt="Regulatory"
          width={18}
          height={18}
        />
      ),
      activeIcon: null,
    },
    {
      name: "Data Room",
      path: "/data-room",
      icon: (
        <Image
          src="/images/folder-library.svg"
          alt="Data Room"
          width={18}
          height={18}
        />
      ),
      activeIcon: null,
    },
    {
      name: "Partner",
      path: "/partner",
      icon: (
        <Image
          src="/images/user-multiple.svg"
          alt="Partner"
          width={18}
          height={18}
        />
      ),
      activeIcon: null,
    },
    {
      name: "Collaboration",
      path: "/collaboration",
      icon: (
        <Image
          src="/images/user-switch.svg"
          alt="Collaboration"
          width={18}
          height={18}
        />
      ),
      activeIcon: null,
    },
  ];

  return (
    <div>
      <nav
        className={`${toggle ? "w-[105px]" : "w-[246px]"} fixed shadow-md sm:block hidden top-0 left-0 z-50 h-screen`}
      >
        <div className="text-[14px] font-medium">
          <div className="h-[72px] px-4 border-b border-[#F3F4F6] flex items-center justify-around">
            {toggle ? (
              <Image
                src="/images/logohalf.svg"
                alt="Test Board Logo"
                width={20}
                height={20}
              />
            ) : (
              <Image
                src="/images/logofull.svg"
                alt="Test Board Logo"
                width={88}
                height={22}
              />
            )}
            <button
              type="button"
              onClick={() => {
                setToggle((value) => !value);
              }}
              className="cursor-pointer border border-[#E5E5E5] h-6 w-6 p-1 flex items-center justify-center rounded-sm"
            >
              <Image
                src="/images/close-icon.svg"
                alt="Close"
                width={16}
                height={16}
                className={`${toggle ? "rotate-180" : "rotate-0"} transition-all duration-500`}
              />
            </button>
          </div>
          <div className="h-[calc(100vh-290px)] overflow-y-auto flex flex-col gap-6 py-4">
            <div className="px-4">
              <div
                className={`${toggle ? "gap-0 justify-center" : "gap-2 justify-between"} border border-[#F3F4F6] p-3 rounded-lg bg-[#F9FAFB] flex items-center w-full h-[80px] text-[#666666] px-4`}
              >
                <div
                  className={`${toggle ? "gap-0 justify-center" : "gap-2 justify-between"} flex items-center`}
                >
                  <p className="shadow-[0_0_12px_0_#F7F7F7] bg-white p-1 rounded-full w-12 h-12 flex justify-center items-center text-[#666]">
                    RM
                  </p>
                  <div
                    className={`${toggle ? "hidden" : "block"} flex flex-col w-[calc(100%-36px)]`}
                  >
                    <p className="text-[12px] font-medium text-[#4B5563]">
                      Seed Fund 2026
                    </p>
                    <p className="text-[12px] text-[#9CA3AF]">GP/LP Fund</p>
                  </div>
                </div>
                <ChevronsUpDown className={`${toggle ? "hidden" : "block"}`} />
              </div>
            </div>
            <div className="px-4 flex flex-col gap-2">
              {tabs.map((e) => (
                <Link
                  href={e.path}
                  key={e.name}
                  className={`${toggle ? "gap-0 justify-center" : "gap-2 justify-start"} ${pathname.endsWith(e.path) ? "text-[#030712] bg-[#F9FAFB] rounded-lg" : "text-[#6B7280] bg-none"} flex items-center p-3`}
                >
                  {pathname.endsWith(e.path) ? e.activeIcon : e.icon}
                  <span className={`${toggle ? "hidden" : "block"}`}>
                    {e.name}
                  </span>
                </Link>
              ))}
            </div>
          </div>
          <div
            className={`${toggle ? "sm:w-[105px]" : "sm:w-[246px]"} h-max py-4 fixed flex flex-col gap-2 bottom-0 left-0`}
          >
            <div className="px-4">
              <Link
                href="/settings"
                className={`${toggle ? "gap-0 justify-center" : "gap-2 justify-start"} ${pathname.endsWith("/settings") ? "text-[#030712] bg-[#F9FAFB] rounded-lg" : "text-[#6B7280] bg-none"} flex items-center p-3`}
              >
                {pathname.endsWith("/settings") ? null : (
                  <Image
                    src="/images/setting-01.svg"
                    alt="Settings"
                    width={18}
                    height={18}
                  />
                )}
                <span className={`${toggle ? "hidden" : "block"}`}>
                  Settings
                </span>
              </Link>
              <button
                type="button"
                className={`${toggle ? "gap-0 justify-center" : "gap-2 justify-start"} w-full text-[#6B7280] flex items-center p-3`}
              >
                <span>
                  <Image
                    src="/images/logout-03.svg"
                    alt="Logout"
                    width={18}
                    height={18}
                  />
                </span>
                <span className={`${toggle ? "hidden" : "block"}`}>Logout</span>
              </button>
            </div>
            <div
              className={`${toggle ? "gap-0 justify-center" : "gap-2 justify-start"} flex items-center w-full h-[80px] text-[#666666] border-t border-[#F3F4F6] px-4`}
            >
              <p className="shadow-[0_0_12px_0_#F7F7F7] border-4 border-[#F7F7F7] p-1 rounded-full w-12 h-12 flex justify-center items-center">
                JD
              </p>
              <div
                className={`${toggle ? "hidden" : "block"} flex flex-col w-[calc(100%-36px)]`}
              >
                <p>John Doe</p>
                <p className="text-[12px] font-medium">rashida.dauda@xyz.com</p>
              </div>
            </div>
          </div>
        </div>
      </nav>
      <div
        className={`${toggle ? "sm:w-[calc(100%-105px)] sm:ml-[105px]" : "sm:w-[calc(100%-246px)] sm:ml-[246px]"} relative w-full bg-white`}
      >
        <div
          className={`${toggle ? "sm:w-[calc(100%-105px)] sm:left-[105px]" : "sm:w-[calc(100%-246px)] sm:left-[246px]"} fixed top-0 z-50 w-full h-[72px] py-4 px-6 bg-white flex items-center justify-between`}
        >
          <div>
            <Image
              src="/images/logofull.svg"
              alt="Test Board Logo"
              width={88}
              height={22}
              className="block sm:hidden"
            />
            <p className="gap-3 justify-start w-full text-[#6B7280] sm:flex items-center p-3 hidden">
              <Image
                src="/images/home-04.svg"
                alt="Home"
                width={18}
                height={18}
              />
              <span>Home</span>
            </p>
          </div>
          <div className="flex items-center gap-2 sm:gap-4">
            <div className="h-11 bg-[#F9FAFB] rounded-lg hidden lg:flex items-center gap-2 py-3 px-4 max-w-[383px]">
              <Search size={18} color="#141B34" />
              <input
                type="text"
                placeholder="Search your dashboard"
                className="placeholder:text-[#9CA3AF] placeholder:text-[14px] outline-none"
              />
            </div>
            <p className="h-8 w-0.5 bg-[#E5E7EB] hidden lg:block"></p>
            <p className="w-10 h-10 bg-[#F9FBFB] flex items-center justify-center rounded-full">
              <Image
                src="/images/notification-03.svg"
                alt="Notification"
                width={24}
                height={24}
              />
            </p>
            <p className="h-10 bg-[#F9FBFB] flex items-center gap-1 justify-center p-2 w-[75px] rounded-[100px]">
              <Image
                src="/images/logohalf.svg"
                alt="Test Board Logo"
                width={20}
                height={20}
              />
              <ChevronsUpDown size={24} />
            </p>
            <button
              type="button"
              onClick={() => {
                setMobileToggle(true);
              }}
              title="Open"
              className="cursor-pointer block sm:hidden"
            >
              <TextAlignJustify />
            </button>
          </div>
        </div>
        <main className="mt-[72px] bg-[#F9FAFB] overflow-hidden rounded-3xl p-6 relative min-h-[calc(100vh-72px)] h-full">
          {children}
          {mobileToggle && (
            <nav className="w-full fixed shadow-md sm:hidden block top-0 left-0 z-50 h-screen bg-white">
              <div className="text-[14px] font-medium">
                <div className="h-[72px] px-4 border-b border-[#F3F4F6] flex justify-between items-center">
                  <Image
                    src="/images/logofull.svg"
                    alt="Test Board Logo"
                    width={88}
                    height={22}
                  />{" "}
                  <button
                    type="button"
                    onClick={() => {
                      setMobileToggle(false);
                    }}
                    title="Close"
                    className="cursor-pointer block sm:hidden"
                  >
                    <X color="black" />
                  </button>
                </div>
                <div className="h-[calc(100vh-290px)] overflow-y-auto flex flex-col gap-6 py-4">
                  <div className="px-4">
                    <div className="gap-2 justify-between border border-[#F3F4F6] p-3 rounded-lg bg-[#F9FAFB] flex items-center w-full h-[80px] text-[#666666] px-4">
                      <div className="gap-2 justify-between flex items-center">
                        <p className="shadow-[0_0_12px_0_#F7F7F7] bg-white p-1 rounded-full w-12 h-12 flex justify-center items-center text-[#666]">
                          RM
                        </p>
                        <div className="flex flex-col w-[calc(100%-36px)]">
                          <p className="text-[12px] font-medium text-[#4B5563]">
                            Seed Fund 2026
                          </p>
                          <p className="text-[12px] text-[#9CA3AF]">
                            GP/LP Fund
                          </p>
                        </div>
                      </div>
                      <ChevronsUpDown className="block" />
                    </div>
                  </div>
                  <div className="px-4 flex flex-col gap-2">
                    {tabs.map((e) => (
                      <Link
                        href={e.path}
                        key={e.name}
                        onClick={() => {
                          setMobileToggle(false);
                        }}
                        className={`gap-2 justify-start ${pathname.endsWith(e.path) ? "text-[#030712] bg-[#F9FAFB] rounded-lg" : "text-[#6B7280] bg-none"} flex items-center p-3`}
                      >
                        {pathname.endsWith(e.path) ? e.activeIcon : e.icon}
                        <span className={`${toggle ? "hidden" : "block"}`}>
                          {e.name}
                        </span>
                      </Link>
                    ))}
                  </div>
                </div>
                <div className="h-max py-4 fixed flex flex-col gap-2 bottom-0 left-0 w-full">
                  <div className="px-4">
                    <Link
                      href="/settings"
                      onClick={() => {
                        setMobileToggle(false);
                      }}
                      className={`gap-2 justify-start ${pathname.endsWith("/settings") ? "text-[#030712] bg-[#F9FAFB] rounded-lg" : "text-[#6B7280] bg-none"} flex items-center p-3`}
                    >
                      {pathname.endsWith("/settings") ? null : (
                        <Image
                          src="/images/setting-01.svg"
                          alt="Settings"
                          width={18}
                          height={18}
                        />
                      )}
                      <span className="block">Settings</span>
                    </Link>
                    <button
                      type="button"
                      onClick={() => {
                        setMobileToggle(false);
                      }}
                      className="gap-2 justify-start w-full text-[#6B7280] flex items-center p-3"
                    >
                      <span>
                        <Image
                          src="/images/logout-03.svg"
                          alt="Logout"
                          width={18}
                          height={18}
                        />
                      </span>
                      <span className="block">Logout</span>
                    </button>
                  </div>
                  <div className="gap-2 justify-start flex items-center w-full h-[80px] text-[#666666] border-t border-[#F3F4F6] px-4">
                    <p className="shadow-[0_0_12px_0_#F7F7F7] border-4 border-[#F7F7F7] p-1 rounded-full w-12 h-12 flex justify-center items-center">
                      JD
                    </p>
                    <div className="flex flex-col w-[calc(100%-36px)]">
                      <p>John Doe</p>
                      <p className="text-[12px] font-medium">
                        rashida.dauda@xyz.com
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </nav>
          )}
        </main>
      </div>
    </div>
  );
}
