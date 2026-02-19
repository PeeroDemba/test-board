"use client";

import { ChevronRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import {
  LineChart,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Line,
  BarChart,
  Bar,
  ResponsiveContainer,
} from "recharts";

export default function Home() {
  const [dashboardHomeState, setDashboardHomeState] = useState<
    "null" | "empty" | "full"
  >("null");

  const statsEmpty = [
    {
      label: "Target Fund Size",
      value: "$10M",
      icon: (
        <Image
          src="/images/money-bag-02.svg"
          alt="Money Bag"
          width={24}
          height={24}
        />
      ),
    },
    {
      label: "Raised",
      value: "$0M",
      icon: (
        <Image
          src="/images/money-receive-square.svg"
          alt="Money Received"
          width={24}
          height={24}
        />
      ),
    },
    {
      label: "Net Asset Value (NAV)",
      value: "$0M",
      icon: (
        <Image
          src="/images/chart-breakout-square.svg"
          alt="Chart Breakout"
          width={24}
          height={24}
        />
      ),
    },
    {
      label: "LPs",
      value: 0,
      icon: (
        <Image
          src="/images/user-multiple.svg"
          alt="User Multiple"
          width={24}
          height={24}
        />
      ),
    },
  ];

  const seedFundEmpty = [
    { key: "Type", value: "GP/LP Fund" },
    { key: "Jurisdiction", value: "Mauritius" },
    { key: "Management Fee", value: "2%" },
    { key: "Carry", value: "20%" },
    { key: "Created", value: "01-10-2026" },
  ];

  const NAVTrendEmpty = [
    {
      name: "Jan",
      NAV: 0,
      Targets: 0,
    },
    {
      name: "Feb",
      NAV: 0,
      Targets: 0,
    },
    {
      name: "March",
      NAV: 0,
      Targets: 0,
    },
    {
      name: "Apr",
      NAV: 0,
      Targets: 0,
    },
    {
      name: "May",
      NAV: 0,
      Targets: 0,
    },
    {
      name: "Jun",
      NAV: 0,
      Targets: 0,
    },
  ];

  const capitalFlowsEmpty = [
    {
      name: "Jan",
      Outflows: 0,
      Inflows: 0,
    },
    {
      name: "Feb",
      Outflows: 0,
      Inflows: 0,
    },
    {
      name: "Mar",
      Outflows: 0,
      Inflows: 0,
    },
    {
      name: "Apr",
      Outflows: 0,
      Inflows: 0,
    },
    {
      name: "May",
      Outflows: 0,
      Inflows: 0,
    },
    {
      name: "Jun",
      Outflows: 0,
      Inflows: 0,
    },
  ];

  const quickAccessEmpty = [
    {
      key: "Legal documents",
      value: "View Legal documents",
      icon: (
        <Image
          src="/images/document-validation.svg"
          alt="Document Validation"
          width={24}
          height={24}
        />
      ),
      disabled: false,
    },
    {
      key: "Invite LPs",
      value: "Invite LPs to your fund",
      icon: (
        <Image
          src="/images/user-multiple.svg"
          alt="User Multiple"
          width={24}
          height={24}
        />
      ),
      disabled: false,
    },
    {
      key: "Capital call",
      value: "Issue capital call",
      icon: (
        <Image
          src="/images/briefcase-09.svg"
          alt="Briefcase"
          width={24}
          height={24}
        />
      ),
      disabled: true,
    },
    {
      key: "Collaborate",
      value: "Work with the Fiduciary",
      icon: <Image src="/images/user.svg" alt="User" width={24} height={24} />,
      disabled: false,
    },
  ];

  const stats = [
    {
      label: "Target Fund Size",
      value: "$10M",
      icon: (
        <Image
          src="/images/money-bag-02.svg"
          alt="Money Bag"
          width={24}
          height={24}
        />
      ),
    },
    {
      label: "Raised",
      value: "$2.5M",
      icon: (
        <Image
          src="/images/money-receive-square.svg"
          alt="Money Received"
          width={24}
          height={24}
        />
      ),
    },
    {
      label: "Net Asset Value (NAV)",
      value: "$12.5M",
      icon: (
        <Image
          src="/images/chart-breakout-square.svg"
          alt="Chart Breakout"
          width={24}
          height={24}
        />
      ),
    },
    {
      label: "LPs",
      value: 24,
      icon: (
        <Image
          src="/images/user-multiple.svg"
          alt="User Multiple"
          width={24}
          height={24}
        />
      ),
    },
  ];

  const seedFund = [
    { key: "Type", value: "GP/LP Fund" },
    { key: "Jurisdiction", value: "Mauritius" },
    { key: "Management Fee", value: "2%" },
    { key: "Carry", value: "20%" },
    { key: "Created", value: "01-10-2026" },
  ];

  const NAVTrend = [
    {
      name: "Jan",
      NAV: 7,
      Targets: 9,
    },
    {
      name: "Feb",
      NAV: 7,
      Targets: 7,
    },
    {
      name: "March",
      NAV: 6,
      Targets: 12,
    },
    {
      name: "Apr",
      NAV: 8,
      Targets: 7,
    },
    {
      name: "May",
      NAV: 7,
      Targets: 5,
    },
    {
      name: "Jun",
      NAV: 5,
      Targets: 6,
    },
  ];

  const capitalFlows = [
    {
      name: "Jan",
      Outflows: 10,
      Inflows: 17,
    },
    {
      name: "Feb",
      Outflows: 17,
      Inflows: 21,
    },
    {
      name: "Mar",
      Outflows: 11,
      Inflows: 16,
    },
    {
      name: "Apr",
      Outflows: 10,
      Inflows: 19,
    },
    {
      name: "May",
      Outflows: 15,
      Inflows: 22,
    },
    {
      name: "Jun",
      Outflows: 11,
      Inflows: 22,
    },
  ];

  const quickAccess = [
    {
      key: "Legal documents",
      value: "View Legal documents",
      icon: (
        <Image
          src="/images/document-validation.svg"
          alt="Document Validation"
          width={24}
          height={24}
        />
      ),
      disabled: false,
    },
    {
      key: "Invite LPs",
      value: "Invite LPs to your fund",
      icon: (
        <Image
          src="/images/user-multiple.svg"
          alt="User Multiple"
          width={24}
          height={24}
        />
      ),
      disabled: false,
    },
    {
      key: "Capital call",
      value: "Issue capital call",
      icon: (
        <Image
          src="/images/briefcase-09.svg"
          alt="Briefcase"
          width={24}
          height={24}
        />
      ),
      disabled: false,
    },
    {
      key: "Collaborate",
      value: "Work with the Fiduciary",
      icon: <Image src="/images/user.svg" alt="User" width={24} height={24} />,
      disabled: false,
    },
  ];

  const topLPs = [
    {
      lp: "Accel Partners",
      committed: "$2.3M",
      funded: "$2.3M",
      ownership: "5.0%",
      status: "Completed",
    },
    {
      lp: "Tiger Global",
      committed: "$267.6k",
      funded: "$22.3k",
      ownership: "5.0%",
      status: "Completed",
    },
    {
      lp: "Insight Partners",
      committed: "$22.3k",
      funded: "$22.3k",
      ownership: "5.0%",
      status: "Completed",
    },
    {
      lp: "Sequoia Capital",
      committed: "$22.3k",
      funded: "$22.3k",
      ownership: "5.0%",
      status: "Partially Funded",
    },
    {
      lp: "Sequoia Capital",
      committed: "$22.3k",
      funded: "$22.3k",
      ownership: "5.0%",
      status: "Partially Funded",
    },
  ];

  function formatter(value: string | undefined): string {
    return `$${value}M`;
  }

  return (
    <section
      onDoubleClick={() => {
        if (dashboardHomeState === "empty") {
          setDashboardHomeState("full");
        } else if (dashboardHomeState === "full") {
          setDashboardHomeState("empty");
        }
      }}
      className="flex flex-col gap-4"
    >
      <div className="flex flex-col gap-2">
        <h1 className="text-[24px] font-bold text-[#111827]">
          Welcome Tabitha
        </h1>
        <p className="text-[14px] text-[#6B7280]">
          Here&apos;s an overview of your fund
        </p>
      </div>

      {dashboardHomeState === "null" && (
        <div className="min-h-[500px] flex flex-col gap-6 justify-center items-center w-full">
          <Image
            src="/images/empty1.svg"
            alt="Empty State"
            width={80}
            height={80}
          />
          <div className="text-center flex flex-col gap-2">
            <h2 className="text-[#111827] font-semibold">
              No entity setup yet
            </h2>
            <p className="text-[#6B7280] text-[14px]">
              No entity setup yet. Create one to get started.
            </p>
          </div>
          <button
            type="button"
            onClick={() => {
              setDashboardHomeState("empty");
            }}
            className="py-2.5 px-4 bg-[#232325] rounded-sm h-10 text-white font-medium text-[14px]"
          >
            Create Fund
          </button>
        </div>
      )}

      {dashboardHomeState === "empty" && (
        <>
          <div className="grid md:grid-cols-2 xl:grid-cols-4 gap-3 w-full">
            {statsEmpty.map((e) => (
              <div
                key={e.label}
                className="p-4 rounded-lg h-40 flex flex-col justify-between gap-4 bg-white"
              >
                <div className="flex justify-between gap-6 items-start">
                  <p className="text-[#6B7280] text-[14px]">{e.label}</p>
                  <p className="bg-[#F9FAFB] p-2 rounded-md h-10 w-10">
                    {e.icon}
                  </p>
                </div>
                <p className="text-[#111827] text-[24px] font-bold">
                  {e.value}
                </p>
              </div>
            ))}
          </div>
          <div className="bg-white rounded-lg p-6 flex flex-col gap-5">
            <div className="flex flex-col gap-4.5">
              <div className="flex gap-2 items-center">
                <p className="text-[#0A0A0A] font-medium">Seed Fund 2026</p>
                <p className="rounded-xl py-1 px-2 bg-[#FEFCE8] text-[#CA8A04] text-[12px] font-medium">
                  Formation
                </p>
              </div>
              <p className="text-[#717182] text-[14px]">
                Your LPA, PPM, and Subscription Agreement have been submitted
                and are under Fiduciary review. Expected status updates in 5-7
                days.
              </p>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 min-[1440px]:grid-cols-5! gap-3 w-full">
              {seedFundEmpty.map((e, index) => (
                <div
                  key={e.key}
                  className={`flex flex-col gap-2 ${index === 1 ? "sm:border-l sm:border-[#E5E7EB] sm:pl-4" : ""} ${index === 2 ? "lg:border-l lg:border-[#E5E7EB] lg:pl-4" : ""} ${index === 3 ? "sm:border-l sm:border-[#E5E7EB] sm:pl-4 lg:border-l-0 lg:pl-0 xl:border-l xl:border-[#E5E7EB] xl:pl-4" : ""} ${index === 4 ? "lg:border-l lg:border-[#E5E7EB] lg:pl-4 xl:border-l-0 xl:pl-0 min-[1440px]:border-l! min-[1440px]:border-[#E5E7EB]! min-[1440px]:pl-4!" : ""}`}
                >
                  <p className="text-[#6B7280] text-[14px]">{e.key}</p>
                  <p className="text-[#374151] text-[14px] font-medium">
                    {e.value}
                  </p>
                </div>
              ))}
            </div>
          </div>
          <div className="grid lg:grid-cols-2 gap-4">
            <div className="rounded-lg bg-white p-4 h-[310px] relative">
              <div className="flex flex-col gap-4">
                <p className="text-[14px] text-[#1F2937] font-semibold">
                  NAV Trend
                </p>
                <div className="flex items-center gap-4">
                  <div className="flex items-center gap-2">
                    <p className="rounded-full w-2 h-2 bg-[#005AE7]"></p>
                    <p className="text-[12px] text-[#4B5563]">NAV ($M)</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <p className="rounded-full w-2 h-2 bg-[#232325]"></p>
                    <p className="text-[12px] text-[#4B5563]">Targets ($M)</p>
                  </div>
                </div>
              </div>
              <ResponsiveContainer width="100%" height="85%">
                <LineChart data={NAVTrendEmpty} margin={{ top: 25 }}>
                  <CartesianGrid
                    horizontal={false}
                    vertical={false}
                    stroke="#F3F4F6"
                  />
                  <XAxis
                    dataKey="name"
                    tick={{ fontSize: 12, color: "#9CA3AF" }}
                    axisLine={false}
                    tickLine={false}
                  />
                  <YAxis
                    width="auto"
                    tick={{ fontSize: 12, color: "#9CA3AF" }}
                    axisLine={false}
                    tickLine={false}
                  />
                  <Line
                    type="monotone"
                    dataKey="NAV"
                    stroke="#ffffff"
                    strokeWidth={2}
                    isAnimationActive={true}
                    dot={false}
                    activeDot={{ r: 5 }}
                  />
                  <Line
                    type="monotone"
                    dataKey="Targets"
                    stroke="#ffffff"
                    strokeWidth={2}
                    isAnimationActive={true}
                    dot={false}
                    activeDot={{ r: 5 }}
                  />
                </LineChart>
              </ResponsiveContainer>
              <div className="flex flex-col z-30 gap-2 items-center h-full justify-center absolute top-0 left-0 w-full">
                <Image
                  src="/images/empty2.svg"
                  alt="Empty State"
                  width={58}
                  height={58}
                />
                <p className="text-[#111827] text-[14px] font-medium">
                  No data available
                </p>
              </div>
            </div>
            <div className="rounded-lg bg-white p-4 h-[310px] relative">
              <div className="flex flex-col gap-4">
                <p className="text-[14px] text-[#1F2937] font-semibold">
                  Capital Flow
                </p>
                <div className="flex items-center gap-4">
                  <div className="flex items-center gap-2">
                    <p className="rounded-full w-2 h-2 bg-[#005AE7]"></p>
                    <p className="text-[12px] text-[#4B5563]">Inflows ($M)</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <p className="rounded-full w-2 h-2 bg-[#232325]"></p>
                    <p className="text-[12px] text-[#4B5563]">Outflows ($M)</p>
                  </div>
                </div>
              </div>
              <ResponsiveContainer width="100%" height="85%">
                <BarChart
                  data={capitalFlowsEmpty}
                  margin={{
                    top: 25,
                  }}
                >
                  <CartesianGrid
                    horizontal={false}
                    vertical={false}
                    stroke="#F3F4F6"
                  />
                  <XAxis
                    dataKey="name"
                    tick={{ fontSize: 12, color: "#9CA3AF" }}
                    axisLine={false}
                    tickLine={false}
                  />
                  <YAxis
                    width="auto"
                    tick={{ fontSize: 12, color: "#9CA3AF" }}
                    tickLine={false}
                    axisLine={false}
                  />
                  <Tooltip
                    formatter={formatter}
                    contentStyle={{
                      borderRadius: 20,
                      display: "flex",
                      flexDirection: "column",
                      justifyContent: "center",
                      alignItems: "center",
                    }}
                    itemStyle={{
                      textAlign: "center",
                    }}
                  />
                  <Bar
                    dataKey="Outflows"
                    fill="#ffffff"
                    isAnimationActive={true}
                    barSize={12}
                    radius={[10, 10, 0, 0]}
                  />
                  <Bar
                    dataKey="Inflows"
                    fill="#ffffff"
                    isAnimationActive={true}
                    barSize={12}
                    radius={[10, 10, 0, 0]}
                  />
                </BarChart>
              </ResponsiveContainer>
              <div className="flex flex-col z-30 gap-2 items-center h-full justify-center absolute top-0 left-0 w-full">
                <Image
                  src="/images/empty2.svg"
                  alt="Empty State"
                  width={58}
                  height={58}
                />
                <p className="text-[#111827] text-[14px] font-medium">
                  No data available
                </p>
              </div>
            </div>
          </div>
          <div className="flex flex-col xl:flex-row gap-4 h-max">
            <div className="rounded-lg bg-white p-4 xl:w-3/5 h-full">
              <div className="flex items-center gap-4 justify-between h-16">
                <p className="text-[14px] text-[#1F2937] font-semibold">
                  Top LPs
                </p>
                <Link
                  href=""
                  className="flex items-center gap-1 text-[14px] text-[#0029B8] font-medium"
                >
                  <span>View All</span>
                  <ChevronRight size={16} />
                </Link>
              </div>
              <div className="w-full overflow-x-auto">
                <div className="bg-[#F3F4F6] h-[49px] w-full grid grid-cols-[repeat(5,148px)] justify-between items-center text-[12px] text-[#6B7280] font-medium">
                  <p className="py-4 px-4 bg-[#F3F4F6]">LP</p>
                  <p className="py-4 px-4 bg-[#F3F4F6]">COMMITTED</p>
                  <p className="py-4 px-4 bg-[#F3F4F6]">FUNDED</p>
                  <p className="py-4 px-4 bg-[#F3F4F6]">OWNERSHIP</p>
                  <p className="py-4 px-4 bg-[#F3F4F6]">STATUS</p>
                </div>
                <div className="flex items-center justify-center h-[300px] relative w-[740px]">
                  <div className="flex flex-col gap-2 items-center justify-center h-full w-full absolute left-0 top-0">
                    <Image
                      src="/images/empty2.svg"
                      alt="Empty State"
                      width={58}
                      height={58}
                    />
                    <p className="text-[#111827] text-[14px] font-medium">
                      No data available
                    </p>
                  </div>
                </div>
              </div>
            </div>
            <div className="rounded-lg bg-white p-4 h-full xl:w-2/5">
              <p className="text-[14px] text-[#1F2937] font-semibold h-16">
                Quick Access
              </p>
              <div className="flex flex-col gap-2 items-center h-full justify-center w-full">
                {quickAccessEmpty.map((e) => {
                  if (e.disabled) {
                    return (
                      <div
                        key={e.key}
                        className="p-4 relative border w-full border-[#F3F4F6] rounded-lg flex items-center gap-4 justify-between"
                      >
                        <div className="w-full h-full bg-[#F3F4F6]/50 rounded-lg absolute top-0 left-0"></div>
                        <div className="flex items-center gap-3">
                          <p className="bg-[#F9FAFB] p-2 rounded-md h-12 w-12 flex justify-center items-center">
                            {e.icon}
                          </p>
                          <div className="flex flex-col gap-1">
                            <p className="text-[14px] text-[#1F2937] font-medium">
                              {e.key}
                            </p>
                            <p className="text-[12px] text-[#6B7280]">
                              {e.value}
                            </p>
                          </div>
                        </div>
                        <Image
                          src="/images/arrow-right-02-round.svg"
                          alt="Right Arrow"
                          width={24}
                          height={24}
                        />
                      </div>
                    );
                  } else {
                    return (
                      <div
                        key={e.key}
                        className="p-4 border w-full border-[#F3F4F6] rounded-lg flex items-center gap-4 justify-between"
                      >
                        <div className="flex items-center gap-3">
                          <p className="bg-[#F9FAFB] p-2 rounded-md h-12 w-12 flex justify-center items-center">
                            {e.icon}
                          </p>
                          <div className="flex flex-col gap-1">
                            <p className="text-[14px] text-[#1F2937] font-medium">
                              {e.key}
                            </p>
                            <p className="text-[12px] text-[#6B7280]">
                              {e.value}
                            </p>
                          </div>
                        </div>
                        <Image
                          src="/images/arrow-right-02-round.svg"
                          alt="Right Arrow"
                          width={24}
                          height={24}
                        />
                      </div>
                    );
                  }
                })}
              </div>
            </div>
          </div>
        </>
      )}

      {dashboardHomeState === "full" && (
        <>
          <div className="grid md:grid-cols-2 xl:grid-cols-4 gap-3 w-full">
            {stats.map((e) => (
              <div
                key={e.label}
                className="p-4 rounded-lg h-40 flex flex-col justify-between gap-4 bg-white"
              >
                <div className="flex justify-between gap-6 items-start">
                  <p className="text-[#6B7280] text-[14px]">{e.label}</p>
                  <p className="bg-[#F9FAFB] p-2 rounded-md h-10 w-10">
                    {e.icon}
                  </p>
                </div>
                <p className="text-[#111827] text-[24px] font-bold">
                  {e.value}
                </p>
              </div>
            ))}
          </div>
          <div className="bg-white rounded-lg p-6 flex flex-col gap-5">
            <div className="flex flex-col gap-4.5">
              <div className="flex gap-2 items-center">
                <p className="text-[#0A0A0A] font-medium">Seed Fund 2026</p>
                <p className="rounded-xl py-1 px-2 bg-[#F0FDF4] text-[#15803D] text-[12px] font-medium">
                  Active
                </p>
              </div>
              <p className="text-[#717182] text-[14px]">
                Your fund is now active. The Seed Fund 2026 can now accept
                investments.
              </p>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 min-[1440px]:grid-cols-5! gap-3 w-full">
              {seedFund.map((e, index) => (
                <div
                  key={e.key}
                  className={`flex flex-col gap-2 ${index === 1 ? "sm:border-l sm:border-[#E5E7EB] sm:pl-4" : ""} ${index === 2 ? "lg:border-l lg:border-[#E5E7EB] lg:pl-4" : ""} ${index === 3 ? "sm:border-l sm:border-[#E5E7EB] sm:pl-4 lg:border-l-0 lg:pl-0 xl:border-l xl:border-[#E5E7EB] xl:pl-4" : ""} ${index === 4 ? "lg:border-l lg:border-[#E5E7EB] lg:pl-4 xl:border-l-0 xl:pl-0 min-[1440px]:border-l! min-[1440px]:border-[#E5E7EB]! min-[1440px]:pl-4!" : ""}`}
                >
                  <p className="text-[#6B7280] text-[14px]">{e.key}</p>
                  <p className="text-[#374151] text-[14px] font-medium">
                    {e.value}
                  </p>
                </div>
              ))}
            </div>
          </div>
          <div className="grid lg:grid-cols-2 gap-4">
            <div className="rounded-lg bg-white p-4 h-[310px]">
              <div className="flex flex-col gap-4">
                <p className="text-[14px] text-[#1F2937] font-semibold">
                  NAV Trend
                </p>
                <div className="flex items-center gap-4">
                  <div className="flex items-center gap-2">
                    <p className="rounded-full w-2 h-2 bg-[#005AE7]"></p>
                    <p className="text-[12px] text-[#4B5563]">NAV ($M)</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <p className="rounded-full w-2 h-2 bg-[#232325]"></p>
                    <p className="text-[12px] text-[#4B5563]">Targets ($M)</p>
                  </div>
                </div>
              </div>
              <ResponsiveContainer width="100%" height="85%">
                <LineChart data={NAVTrend} margin={{ top: 25 }}>
                  <CartesianGrid
                    horizontal={true}
                    vertical={false}
                    stroke="#F3F4F6"
                  />
                  <XAxis
                    dataKey="name"
                    tick={{ fontSize: 12, color: "#9CA3AF" }}
                    axisLine={false}
                    tickLine={false}
                  />
                  <YAxis
                    width="auto"
                    tick={{ fontSize: 12, color: "#9CA3AF" }}
                    axisLine={false}
                    tickLine={false}
                  />
                  <Tooltip
                    formatter={formatter}
                    contentStyle={{
                      borderRadius: 20,
                      display: "flex",
                      flexDirection: "column",
                      justifyContent: "center",
                      alignItems: "center",
                    }}
                    itemStyle={{
                      textAlign: "center",
                    }}
                  />
                  <Line
                    type="monotone"
                    dataKey="NAV"
                    stroke="#005AE7"
                    strokeWidth={2}
                    isAnimationActive={true}
                    dot={false}
                    activeDot={{ r: 5 }}
                  />
                  <Line
                    type="monotone"
                    dataKey="Targets"
                    stroke="#232325"
                    strokeWidth={2}
                    isAnimationActive={true}
                    dot={false}
                    activeDot={{ r: 5 }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
            <div className="rounded-lg bg-white p-4 h-[310px]">
              <div className="flex flex-col gap-4">
                <p className="text-[14px] text-[#1F2937] font-semibold">
                  Capital Flow
                </p>
                <div className="flex items-center gap-4">
                  <div className="flex items-center gap-2">
                    <p className="rounded-full w-2 h-2 bg-[#005AE7]"></p>
                    <p className="text-[12px] text-[#4B5563]">Inflows ($M)</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <p className="rounded-full w-2 h-2 bg-[#232325]"></p>
                    <p className="text-[12px] text-[#4B5563]">Outflows ($M)</p>
                  </div>
                </div>
              </div>
              <ResponsiveContainer width="100%" height="85%">
                <BarChart
                  data={capitalFlows}
                  margin={{
                    top: 25,
                  }}
                >
                  <CartesianGrid
                    horizontal={true}
                    vertical={false}
                    stroke="#F3F4F6"
                  />
                  <XAxis
                    dataKey="name"
                    tick={{ fontSize: 12, color: "#9CA3AF" }}
                    axisLine={false}
                    tickLine={false}
                  />
                  <YAxis
                    width="auto"
                    tick={{ fontSize: 12, color: "#9CA3AF" }}
                    tickLine={false}
                    axisLine={false}
                  />
                  <Tooltip
                    formatter={formatter}
                    contentStyle={{
                      borderRadius: 20,
                      display: "flex",
                      flexDirection: "column",
                      justifyContent: "center",
                      alignItems: "center",
                    }}
                    itemStyle={{
                      textAlign: "center",
                    }}
                  />
                  <Bar
                    dataKey="Outflows"
                    fill="#232325"
                    isAnimationActive={true}
                    barSize={12}
                    radius={[10, 10, 0, 0]}
                  />
                  <Bar
                    dataKey="Inflows"
                    fill="#005AE7"
                    isAnimationActive={true}
                    barSize={12}
                    radius={[10, 10, 0, 0]}
                  />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
          <div className="flex flex-col xl:flex-row gap-4">
            <div className="rounded-lg bg-white p-4 xl:w-3/5 h-full">
              <div className="flex items-center gap-4 justify-between h-16">
                <p className="text-[14px] text-[#1F2937] font-semibold">
                  Top LPs
                </p>
                <Link
                  href=""
                  className="flex items-center gap-1 text-[14px] text-[#0029B8] font-medium"
                >
                  <span>View All</span>
                  <ChevronRight size={16} />
                </Link>
              </div>
              <div className="w-full overflow-x-auto overflow-y-hidden h-full">
                <div className="bg-[#F3F4F6] h-[49px] w-full grid grid-cols-[repeat(5,148px)] justify-between items-center text-[12px] text-[#6B7280] font-medium">
                  <p className="py-4 px-4 bg-[#F3F4F6]">LP</p>
                  <p className="py-4 px-4 bg-[#F3F4F6]">COMMITTED</p>
                  <p className="py-4 px-4 bg-[#F3F4F6]">FUNDED</p>
                  <p className="py-4 px-4 bg-[#F3F4F6]">OWNERSHIP</p>
                  <p className="py-4 px-4 bg-[#F3F4F6]">STATUS</p>
                </div>
                {topLPs.map((e, index) => (
                  <div
                    key={index}
                    className="h-13 bg-white border-b border-[#F3F4F6] w-full grid grid-cols-[repeat(5,148px)] justify-between items-center text-[12px] text-[#6B7280] font-medium"
                  >
                    <p className="py-4 px-4 text-[#374151] text-[14px] font-medium">
                      {e.lp}
                    </p>
                    <p className="py-4 px-4 text-[#6B7280] text-[14px] font-medium">
                      {e.committed}
                    </p>
                    <p className="py-4 px-4 text-[#6B7280] text-[14px] font-medium">
                      {e.funded}
                    </p>
                    <div className="py-4 px-4">
                      <p className="bg-[#F3F4F6] w-max py-1 px-1.5 rounded-xl text-[#374151] text-[12px] font-medium flex items-center justify-center">
                        {e.ownership}
                      </p>
                    </div>
                    <div className="py-4 px-4">
                      {e.status === "Completed" ? (
                        <p className="rounded-xl w-max py-1 px-2 bg-[#F0FDF4] text-[#15803D] text-[12px] font-medium">
                          {e.status}
                        </p>
                      ) : (
                        <p className="rounded-xl w-max py-1 px-2 bg-[#FEFCE8] text-[#CA8A04] text-[12px] font-medium">
                          {e.status}
                        </p>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="rounded-lg bg-white p-4 h-full xl:w-2/5">
              <p className="text-[14px] text-[#1F2937] font-semibold h-16">
                Quick Access
              </p>
              <div className="flex flex-col gap-2 items-center h-full justify-center w-full">
                {quickAccess.map((e) => {
                  if (e.disabled) {
                    return (
                      <div
                        key={e.key}
                        className="p-4 relative border w-full border-[#F3F4F6] rounded-lg flex items-center gap-4 justify-between"
                      >
                        <div className="w-full h-full bg-[#F3F4F6]/50 rounded-lg absolute top-0 left-0"></div>
                        <div className="flex items-center gap-3">
                          <p className="bg-[#F9FAFB] p-2 rounded-md h-12 w-12 flex justify-center items-center">
                            {e.icon}
                          </p>
                          <div className="flex flex-col gap-1">
                            <p className="text-[14px] text-[#1F2937] font-medium">
                              {e.key}
                            </p>
                            <p className="text-[12px] text-[#6B7280]">
                              {e.value}
                            </p>
                          </div>
                        </div>
                        <Image
                          src="/images/arrow-right-02-round.svg"
                          alt="Right Arrow"
                          width={24}
                          height={24}
                        />
                      </div>
                    );
                  } else {
                    return (
                      <div
                        key={e.key}
                        className="p-4 border w-full border-[#F3F4F6] rounded-lg flex items-center gap-4 justify-between"
                      >
                        <div className="flex items-center gap-3">
                          <p className="bg-[#F9FAFB] p-2 rounded-md h-12 w-12 flex justify-center items-center">
                            {e.icon}
                          </p>
                          <div className="flex flex-col gap-1">
                            <p className="text-[14px] text-[#1F2937] font-medium">
                              {e.key}
                            </p>
                            <p className="text-[12px] text-[#6B7280]">
                              {e.value}
                            </p>
                          </div>
                        </div>
                        <Image
                          src="/images/arrow-right-02-round.svg"
                          alt="Right Arrow"
                          width={24}
                          height={24}
                        />
                      </div>
                    );
                  }
                })}
              </div>
            </div>
          </div>
        </>
      )}
    </section>
  );
}
