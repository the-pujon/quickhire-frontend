import Image from "next/image";
import svgPaths from "../imports/svg-etu9o6zky7";
import { imgLandingPageCtaDesktop3 } from "../imports/svg-twp31";
import imgLandingPageCtaDesktop1 from "@/assets/imgLandingPageCtaDesktop1.png";

function DashboardMock() {
  return (
    <div
      style={{
        display: "flex",
        height: "100%",
        background: "white",
        overflow: "hidden",
      }}
    >
      {/*      Sidebar      */}
      <div
        style={{
          width: "106.53px",
          background: "#f8f8fd",
          borderRight: "0.392px solid #d3d6db",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          flexShrink: 0,
          overflow: "hidden",
        }}
      >
        {/* Top section */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "12.53px",
            paddingTop: "12.53px",
          }}
        >
          {/* Logo */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "3.13px",
              paddingLeft: "12.53px",
              paddingRight: "25px",
            }}
          >
            <div
              style={{
                width: "12.53px",
                height: "12.53px",
                borderRadius: "50%",
                background: "#4640DE",
                flexShrink: 0,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <svg width="7" height="5" viewBox="0 0 7 5" fill="none">
                <path
                  d="M1 1.5h5M1 3.5h3"
                  stroke="white"
                  strokeWidth="0.9"
                  strokeLinecap="round"
                />
              </svg>
            </div>
            <span
              style={{
                fontFamily: "'Red Hat Display', sans-serif",
                fontWeight: 700,
                fontSize: "9.4px",
                color: "#202430",
                letterSpacing: "-0.094px",
                whiteSpace: "nowrap",
              }}
            >
              QuickHire
            </span>
          </div>

          {/* Nav items */}
          <div style={{ display: "flex", flexDirection: "column" }}>
            {/* Active – Dashboard */}
            <div style={{ display: "flex", alignItems: "stretch" }}>
              <div
                style={{
                  width: "1.57px",
                  background: "#4640DE",
                  flexShrink: 0,
                }}
              />
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "6.27px",
                  background: "#e9ebfd",
                  paddingLeft: "6.27px",
                  paddingTop: "4.7px",
                  paddingBottom: "4.7px",
                  flex: 1,
                }}
              >
                <svg width="9.4" height="9.4" viewBox="0 0 24 24" fill="none">
                  <rect
                    x="3"
                    y="3"
                    width="8"
                    height="5"
                    rx="0.5"
                    stroke="#4640DE"
                    strokeWidth="1.5"
                  />
                  <rect
                    x="3"
                    y="11"
                    width="8"
                    height="10"
                    rx="0.5"
                    stroke="#4640DE"
                    strokeWidth="1.5"
                  />
                  <rect
                    x="13"
                    y="3"
                    width="8"
                    height="10"
                    rx="0.5"
                    stroke="#4640DE"
                    strokeWidth="1.5"
                  />
                  <rect
                    x="13"
                    y="16"
                    width="8"
                    height="5"
                    rx="0.5"
                    stroke="#4640DE"
                    strokeWidth="1.5"
                  />
                </svg>
                <span
                  style={{
                    fontFamily: "'Inter', sans-serif",
                    fontWeight: 500,
                    fontSize: "6.27px",
                    color: "#4640DE",
                  }}
                >
                  Dashboard
                </span>
              </div>
            </div>

            {[
              {
                label: "Messages",
                badge: "1",
                icon: (
                  <svg width="9.4" height="9.4" viewBox="0 0 24 24" fill="none">
                    <path
                      d="M4 4h16v13H4z"
                      stroke="#7C8493"
                      strokeWidth="1.5"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M4 4l8 8.5L20 4"
                      stroke="#7C8493"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                ),
              },
              {
                label: "Company Profile",
                icon: (
                  <svg width="9.4" height="9.4" viewBox="0 0 24 24" fill="none">
                    <path
                      d="M3 22V9l9-5 9 5v13"
                      stroke="#7C8493"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M9 22v-7h6v7"
                      stroke="#7C8493"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                ),
              },
              {
                label: "All Applicants",
                icon: (
                  <svg width="9.4" height="9.4" viewBox="0 0 24 24" fill="none">
                    <circle
                      cx="9"
                      cy="7"
                      r="4"
                      stroke="#7C8493"
                      strokeWidth="1.5"
                    />
                    <path
                      d="M3 21c0-3.314 2.686-6 6-6s6 2.686 6 6"
                      stroke="#7C8493"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                    />
                    <path
                      d="M16 3.13a4 4 0 010 7.75"
                      stroke="#7C8493"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                    />
                    <path
                      d="M21 21c0-3.314-2.686-6-6-6"
                      stroke="#7C8493"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                    />
                  </svg>
                ),
              },
              {
                label: "Job Listing",
                icon: (
                  <svg width="9.4" height="9.4" viewBox="0 0 24 24" fill="none">
                    <rect
                      x="3"
                      y="7"
                      width="18"
                      height="15"
                      rx="1"
                      stroke="#7C8493"
                      strokeWidth="1.5"
                    />
                    <path
                      d="M8 7V5a4 4 0 018 0v2"
                      stroke="#7C8493"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                    />
                    <path
                      d="M8 13h8M8 17h5"
                      stroke="#7C8493"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                    />
                  </svg>
                ),
              },
              {
                label: "My Schedule",
                icon: (
                  <svg width="9.4" height="9.4" viewBox="0 0 24 24" fill="none">
                    <rect
                      x="3"
                      y="4"
                      width="18"
                      height="18"
                      rx="1"
                      stroke="#7C8493"
                      strokeWidth="1.5"
                    />
                    <path
                      d="M8 2v4M16 2v4M3 10h18"
                      stroke="#7C8493"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                    />
                  </svg>
                ),
              },
            ].map((item) => (
              <div
                key={item.label}
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  paddingLeft: "12.53px",
                  paddingRight: "6.27px",
                  paddingTop: "4.7px",
                  paddingBottom: "4.7px",
                }}
              >
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "6.27px",
                  }}
                >
                  {item.icon}
                  <span
                    style={{
                      fontFamily: "'Inter', sans-serif",
                      fontWeight: 500,
                      fontSize: "6.27px",
                      color: "#7C8493",
                    }}
                  >
                    {item.label}
                  </span>
                </div>
                {item.badge && (
                  <div
                    style={{
                      width: "9.4px",
                      height: "9.4px",
                      borderRadius: "50%",
                      background: "#4640DE",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    <span
                      style={{
                        fontFamily: "'Epilogue', sans-serif",
                        fontWeight: 600,
                        fontSize: "5.48px",
                        color: "white",
                      }}
                    >
                      1
                    </span>
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Divider */}
          <div style={{ height: "0.392px", background: "#ccccf5" }} />

          {/* Settings label */}
          <div style={{ paddingLeft: "12.53px" }}>
            <span
              style={{
                fontFamily: "'Inter', sans-serif",
                fontWeight: 600,
                fontSize: "5.48px",
                color: "#202430",
                opacity: 0.5,
                letterSpacing: "0.219px",
                textTransform: "uppercase",
              }}
            >
              Settings
            </span>
          </div>

          {[
            {
              label: "Settings",
              icon: (
                <svg width="9.4" height="9.4" viewBox="0 0 24 24" fill="none">
                  <circle
                    cx="12"
                    cy="12"
                    r="3"
                    stroke="#7C8493"
                    strokeWidth="1.5"
                  />
                  <path
                    d="M12 1v3M12 20v3M4.22 4.22l2.12 2.12M17.66 17.66l2.12 2.12M1 12h3M20 12h3M4.22 19.78l2.12-2.12M17.66 6.34l2.12-2.12"
                    stroke="#7C8493"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                  />
                </svg>
              ),
            },
            {
              label: "Help Center",
              icon: (
                <svg width="9.4" height="9.4" viewBox="0 0 24 24" fill="none">
                  <circle
                    cx="12"
                    cy="12"
                    r="9"
                    stroke="#7C8493"
                    strokeWidth="1.5"
                  />
                  <path
                    d="M9.09 9a3 3 0 015.83 1c0 2-3 3-3 3"
                    stroke="#7C8493"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                  />
                  <circle
                    cx="12"
                    cy="17"
                    r="0.5"
                    fill="#7C8493"
                    stroke="#7C8493"
                    strokeWidth="0.5"
                  />
                </svg>
              ),
            },
          ].map((item) => (
            <div
              key={item.label}
              style={{
                display: "flex",
                alignItems: "center",
                gap: "6.27px",
                paddingLeft: "12.53px",
                paddingRight: "6.27px",
                paddingTop: "4.7px",
                paddingBottom: "4.7px",
              }}
            >
              {item.icon}
              <span
                style={{
                  fontFamily: "'Inter', sans-serif",
                  fontWeight: 500,
                  fontSize: "6.27px",
                  color: "#7C8493",
                }}
              >
                {item.label}
              </span>
            </div>
          ))}
        </div>

        {/* Profile */}
        <div style={{ padding: "8px 12.53px 12px" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "6.27px" }}>
            <div
              style={{
                width: "18.8px",
                height: "18.8px",
                borderRadius: "50%",
                overflow: "hidden",
                flexShrink: 0,
                position: "relative",
              }}
            >
              <div
                style={{
                  position: "absolute",
                  inset: 0,
                  maskImage: `url('${imgLandingPageCtaDesktop3}')`,
                  maskSize: "48px 48px",
                  maskPosition: "0px 6px",
                  WebkitMaskImage: `url('${imgLandingPageCtaDesktop3}')`,
                  WebkitMaskSize: "48px 48px",
                  WebkitMaskPosition: "0px 6px",
                }}
              >
                <Image
                  src={imgLandingPageCtaDesktop1}
                  alt=""
                  fill
                  style={{ objectFit: "cover" }}
                />
              </div>
            </div>
            <div style={{ display: "flex", flexDirection: "column" }}>
              <span
                style={{
                  fontFamily: "'Epilogue', sans-serif",
                  fontWeight: 600,
                  fontSize: "7.05px",
                  color: "#25324b",
                  lineHeight: 1.6,
                }}
              >
                Maria Kelly
              </span>
              <span
                style={{
                  fontFamily: "'Epilogue', sans-serif",
                  fontWeight: 400,
                  fontSize: "5.48px",
                  color: "#515b6f",
                  opacity: 0.5,
                  lineHeight: 1.6,
                }}
              >
                MariaKlly@email.com
              </span>
            </div>
          </div>
        </div>
      </div>

      {/*      Main content      */}
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          flex: 1,
          overflow: "hidden",
        }}
      >
        {/* Top Nav */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            background: "white",
            padding: "6.27px 12.53px",
            borderBottom: "0.392px solid #d6ddeb",
            flexShrink: 0,
          }}
        >
          {/* Company info */}
          <div style={{ display: "flex", alignItems: "center", gap: "6.27px" }}>
            <div style={{ width: "18.8px", height: "18.8px", flexShrink: 0 }}>
              <svg width="18.8" height="18.8" viewBox="0 0 32 32" fill="none">
                <polygon points="8,4 8,24 16,29 16,9" fill="#449B82" />
                <polygon points="24,4 24,24 16,29 16,9" fill="#9BDB9C" />
                <polygon points="8,4 16,8 24,4 16,0" fill="#56CDAD" />
                <polygon points="10,13 16,17 22,13 16,9" fill="white" />
              </svg>
            </div>
            <div style={{ display: "flex", flexDirection: "column" }}>
              <span
                style={{
                  fontFamily: "'Epilogue', sans-serif",
                  fontWeight: 400,
                  fontSize: "6.27px",
                  color: "#515b6f",
                  lineHeight: 1.6,
                }}
              >
                Company
              </span>
              <div
                style={{ display: "flex", alignItems: "center", gap: "3.13px" }}
              >
                <span
                  style={{
                    fontFamily: "'Epilogue', sans-serif",
                    fontWeight: 600,
                    fontSize: "7.83px",
                    color: "#25324b",
                    lineHeight: 1.2,
                  }}
                >
                  Nomad
                </span>
                <svg width="9.4" height="9.4" viewBox="0 0 24 24" fill="none">
                  <path
                    d="M6 9l6 6 6-6"
                    stroke="#25324B"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>
            </div>
          </div>

          {/* Right actions */}
          <div style={{ display: "flex", alignItems: "center", gap: "9.4px" }}>
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none">
              <circle
                cx="11"
                cy="11"
                r="7"
                stroke="#7C8493"
                strokeWidth="1.5"
              />
              <path
                d="M16.5 16.5L21 21"
                stroke="#7C8493"
                strokeWidth="1.5"
                strokeLinecap="round"
              />
            </svg>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "3.13px",
                background: "#4640DE",
                padding: "3.13px 9.4px",
              }}
            >
              <span style={{ color: "white", fontSize: "8px", lineHeight: 1 }}>
                +
              </span>
              <span
                style={{
                  fontFamily: "'Epilogue', sans-serif",
                  fontWeight: 700,
                  fontSize: "6.27px",
                  color: "white",
                  lineHeight: 1.6,
                  whiteSpace: "nowrap",
                }}
              >
                Post a job
              </span>
            </div>
          </div>
        </div>

        {/* Dashboard body */}
        <div
          style={{
            display: "flex",
            flex: 1,
            background: "#f8f8fd",
            overflow: "hidden",
          }}
        >
          {/* Left: main area */}
          <div
            style={{
              flex: 1,
              padding: "9.4px 12.53px",
              display: "flex",
              flexDirection: "column",
              gap: "6.27px",
              overflow: "hidden",
            }}
          >
            {/* Greeting row */}
            <div
              style={{
                display: "flex",
                alignItems: "flex-start",
                justifyContent: "space-between",
              }}
            >
              <div>
                <p
                  style={{
                    fontFamily: "'Epilogue', sans-serif",
                    fontWeight: 600,
                    fontSize: "9.4px",
                    color: "#25324b",
                    lineHeight: 1.6,
                    margin: 0,
                  }}
                >
                  Good morning, Maria
                </p>
                <p
                  style={{
                    fontFamily: "'Epilogue', sans-serif",
                    fontWeight: 400,
                    fontSize: "5.48px",
                    color: "#515b6f",
                    lineHeight: 1.6,
                    margin: 0,
                  }}
                >
                  Here is your job listings statistic report from July 19 - July
                  25.
                </p>
              </div>
              <div
                style={{
                  border: "0.392px solid #d6ddeb",
                  padding: "2.35px 6.27px",
                  fontFamily: "'Epilogue', sans-serif",
                  fontWeight: 400,
                  fontSize: "5.48px",
                  color: "#515b6f",
                  background: "white",
                  whiteSpace: "nowrap",
                  flexShrink: 0,
                }}
              >
                Jul 19 - Jul 25 ▾
              </div>
            </div>

            {/* Stat cards */}
            <div style={{ display: "flex", gap: "6.27px" }}>
              {[
                { num: "76", label: "New candidates to review", bg: "#4640DE" },
                { num: "3", label: "Schedule for today", bg: "#56CDAD" },
                { num: "24", label: "Messages received", bg: "#26A4FF" },
              ].map((card) => (
                <div
                  key={card.label}
                  style={{
                    flex: 1,
                    background: card.bg,
                    padding: "6.27px",
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "space-between",
                    gap: "4px",
                  }}
                >
                  <div
                    style={{
                      display: "flex",
                      alignItems: "flex-start",
                      justifyContent: "space-between",
                    }}
                  >
                    <span
                      style={{
                        fontFamily: "'Clash Display', sans-serif",
                        fontWeight: 600,
                        fontSize: "20px",
                        color: "white",
                        lineHeight: 1,
                      }}
                    >
                      {card.num}
                    </span>
                    <div
                      style={{
                        background: "rgba(255,255,255,0.2)",
                        padding: "2px 4px",
                        display: "flex",
                        alignItems: "center",
                      }}
                    >
                      <svg width="7" height="7" viewBox="0 0 24 24" fill="none">
                        <path
                          d="M5 12h14M13 6l6 6-6 6"
                          stroke="white"
                          strokeWidth="2.5"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </div>
                  </div>
                  <p
                    style={{
                      fontFamily: "'Epilogue', sans-serif",
                      fontWeight: 400,
                      fontSize: "5.48px",
                      color: "white",
                      lineHeight: 1.4,
                      margin: 0,
                    }}
                  >
                    {card.label}
                  </p>
                </div>
              ))}
            </div>

            {/* Job statistics */}
            <div
              style={{
                background: "white",
                border: "0.392px solid #d6ddeb",
                padding: "6.27px",
                flex: 1,
                display: "flex",
                flexDirection: "column",
              }}
            >
              {/* Header row */}
              <div
                style={{
                  display: "flex",
                  alignItems: "flex-start",
                  justifyContent: "space-between",
                  marginBottom: "4px",
                }}
              >
                <div>
                  <p
                    style={{
                      fontFamily: "'Epilogue', sans-serif",
                      fontWeight: 600,
                      fontSize: "6.27px",
                      color: "#25324b",
                      lineHeight: 1.6,
                      margin: 0,
                    }}
                  >
                    Job Statistics
                  </p>
                  <p
                    style={{
                      fontFamily: "'Epilogue', sans-serif",
                      fontWeight: 400,
                      fontSize: "5.48px",
                      color: "#7c8493",
                      lineHeight: 1.6,
                      margin: 0,
                    }}
                  >
                    Showing 20 Jan - 20 Jul
                  </p>
                </div>
                <div style={{ display: "flex", gap: "2px" }}>
                  {["Week", "Month", "Year"].map((t, i) => (
                    <span
                      key={t}
                      style={{
                        fontFamily: "'Epilogue', sans-serif",
                        fontWeight: i === 1 ? 600 : 400,
                        fontSize: "5.48px",
                        color: i === 1 ? "#4640DE" : "#7c8493",
                        padding: "1px 3px",
                        borderBottom: i === 1 ? "0.8px solid #4640DE" : "none",
                        lineHeight: 1.6,
                        cursor: "pointer",
                      }}
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              {/* Tabs */}
              <div
                style={{
                  display: "flex",
                  gap: "9.4px",
                  marginBottom: "6px",
                  borderBottom: "0.392px solid #d6ddeb",
                  paddingBottom: "2px",
                }}
              >
                {["Overview", "Jobs Views", "Jobs Applied"].map((tab, i) => (
                  <span
                    key={tab}
                    style={{
                      fontFamily: "'Epilogue', sans-serif",
                      fontWeight: i === 0 ? 600 : 400,
                      fontSize: "5.48px",
                      color: i === 0 ? "#25324b" : "#7c8493",
                      paddingBottom: "3px",
                      borderBottom: i === 0 ? "1.2px solid #25324b" : "none",
                      lineHeight: 1.6,
                    }}
                  >
                    {tab}
                  </span>
                ))}
              </div>

              {/* Bar chart */}
              <div
                style={{
                  display: "flex",
                  alignItems: "flex-end",
                  gap: "4px",
                  flex: 1,
                  minHeight: "40px",
                }}
              >
                {[
                  { j: 65, a: 45 },
                  { j: 80, a: 60 },
                  { j: 95, a: 75 },
                  { j: 55, a: 40 },
                  { j: 100, a: 80 },
                  { j: 70, a: 52 },
                  { j: 50, a: 38 },
                ].map((bar, i) => (
                  <div
                    key={i}
                    style={{
                      display: "flex",
                      alignItems: "flex-end",
                      flex: 1,
                      gap: "1.5px",
                      height: "100%",
                    }}
                  >
                    <div
                      style={{
                        flex: 1,
                        height: `${bar.j}%`,
                        background: "#4640DE",
                      }}
                    />
                    <div
                      style={{
                        flex: 1,
                        height: `${bar.a}%`,
                        background: "#26A4FF",
                      }}
                    />
                  </div>
                ))}
              </div>

              {/* Legend */}
              <div style={{ display: "flex", gap: "8px", marginTop: "4px" }}>
                {[
                  { color: "#4640DE", label: "Job View" },
                  { color: "#26A4FF", label: "Job Applied" },
                ].map((leg) => (
                  <div
                    key={leg.label}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "2px",
                    }}
                  >
                    <div
                      style={{
                        width: "6px",
                        height: "6px",
                        background: leg.color,
                      }}
                    />
                    <span
                      style={{
                        fontFamily: "'Epilogue', sans-serif",
                        fontSize: "4.7px",
                        color: "#7c8493",
                      }}
                    >
                      {leg.label}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right panels */}
          <div
            style={{
              width: "105px",
              flexShrink: 0,
              padding: "9.4px 9.4px 9.4px 0",
              display: "flex",
              flexDirection: "column",
              gap: "6.27px",
            }}
          >
            {/* Jobs Open */}
            <div
              style={{
                background: "white",
                border: "0.392px solid #d6ddeb",
                padding: "7.83px",
              }}
            >
              <p
                style={{
                  fontFamily: "'Epilogue', sans-serif",
                  fontWeight: 600,
                  fontSize: "6.27px",
                  color: "#25324b",
                  lineHeight: 1.6,
                  margin: "0 0 2px",
                }}
              >
                Jobs Open
              </p>
              <span
                style={{
                  fontFamily: "'Clash Display', sans-serif",
                  fontWeight: 600,
                  fontSize: "22px",
                  color: "#25324b",
                  lineHeight: 1,
                  display: "block",
                }}
              >
                12
              </span>
              <p
                style={{
                  fontFamily: "'Epilogue', sans-serif",
                  fontWeight: 400,
                  fontSize: "5.48px",
                  color: "#7c8493",
                  lineHeight: 1.6,
                  margin: 0,
                }}
              >
                Jobs Opened
              </p>
            </div>

            {/* Job Views */}
            <div
              style={{
                background: "white",
                border: "0.392px solid #d6ddeb",
                padding: "7.83px",
              }}
            >
              <p
                style={{
                  fontFamily: "'Epilogue', sans-serif",
                  fontWeight: 600,
                  fontSize: "6.27px",
                  color: "#25324b",
                  lineHeight: 1.6,
                  margin: "0 0 2px",
                }}
              >
                Job Views
              </p>
              <span
                style={{
                  fontFamily: "'Clash Display', sans-serif",
                  fontWeight: 600,
                  fontSize: "16px",
                  color: "#25324b",
                  lineHeight: 1,
                  display: "block",
                }}
              >
                2,342
              </span>
              <div
                style={{ display: "flex", alignItems: "center", gap: "2px" }}
              >
                <span style={{ color: "#56cdad", fontSize: "5px" }}>▲</span>
                <span
                  style={{
                    fontFamily: "'Epilogue', sans-serif",
                    fontSize: "4.7px",
                    color: "#56cdad",
                  }}
                >
                  6.4%
                </span>
                <span
                  style={{
                    fontFamily: "'Epilogue', sans-serif",
                    fontSize: "4.7px",
                    color: "#7c8493",
                  }}
                >
                  this week
                </span>
              </div>
            </div>

            {/* Job Applied */}
            <div
              style={{
                background: "white",
                border: "0.392px solid #d6ddeb",
                padding: "7.83px",
              }}
            >
              <p
                style={{
                  fontFamily: "'Epilogue', sans-serif",
                  fontWeight: 600,
                  fontSize: "6.27px",
                  color: "#25324b",
                  lineHeight: 1.6,
                  margin: "0 0 2px",
                }}
              >
                Job Applied
              </p>
              <span
                style={{
                  fontFamily: "'Clash Display', sans-serif",
                  fontWeight: 600,
                  fontSize: "16px",
                  color: "#25324b",
                  lineHeight: 1,
                  display: "block",
                }}
              >
                654
              </span>
              <div
                style={{ display: "flex", alignItems: "center", gap: "2px" }}
              >
                <span style={{ color: "#ff6550", fontSize: "5px" }}>▼</span>
                <span
                  style={{
                    fontFamily: "'Epilogue', sans-serif",
                    fontSize: "4.7px",
                    color: "#ff6550",
                  }}
                >
                  3.9%
                </span>
                <span
                  style={{
                    fontFamily: "'Epilogue', sans-serif",
                    fontSize: "4.7px",
                    color: "#7c8493",
                  }}
                >
                  this week
                </span>
              </div>
            </div>

            {/* Applicants Summary */}
            <div
              style={{
                background: "white",
                border: "0.392px solid #d6ddeb",
                padding: "7.83px",
                flex: 1,
              }}
            >
              <p
                style={{
                  fontFamily: "'Epilogue', sans-serif",
                  fontWeight: 600,
                  fontSize: "6.27px",
                  color: "#25324b",
                  lineHeight: 1.6,
                  margin: "0 0 2px",
                }}
              >
                Applicants Summary
              </p>
              <span
                style={{
                  fontFamily: "'Clash Display', sans-serif",
                  fontWeight: 600,
                  fontSize: "22px",
                  color: "#25324b",
                  lineHeight: 1,
                  display: "block",
                }}
              >
                67
              </span>
              <p
                style={{
                  fontFamily: "'Epilogue', sans-serif",
                  fontWeight: 400,
                  fontSize: "5.48px",
                  color: "#7c8493",
                  lineHeight: 1.6,
                  margin: "0 0 4px",
                }}
              >
                Applicants
              </p>
              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  gap: "2.5px",
                }}
              >
                {[
                  { label: "Full Time", count: "41", color: "#4640DE" },
                  { label: "Part Time", count: "24", color: "#26A4FF" },
                  { label: "Internship", count: "12", color: "#56CDAD" },
                  { label: "Contract", count: "30", color: "#FF6550" },
                  { label: "Remote", count: "22", color: "#FFB836" },
                ].map((item) => (
                  <div
                    key={item.label}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                    }}
                  >
                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: "2px",
                      }}
                    >
                      <div
                        style={{
                          width: "4px",
                          height: "4px",
                          borderRadius: "50%",
                          background: item.color,
                          flexShrink: 0,
                        }}
                      />
                      <span
                        style={{
                          fontFamily: "'Epilogue', sans-serif",
                          fontSize: "4.7px",
                          color: "#7c8493",
                        }}
                      >
                        {item.label}
                      </span>
                    </div>
                    <span
                      style={{
                        fontFamily: "'Epilogue', sans-serif",
                        fontSize: "4.7px",
                        color: "#25324b",
                        fontWeight: 500,
                      }}
                    >
                      {item.count}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export function StartPostingCTA() {
  return (
    <>
      {/*
             Desktop (≥ 1280px)     
        The shape container uses left:124px + right:124px (no fixed width) so it
        naturally adapts to any viewport ≥ 1280px.  The SVG scales with
        preserveAspectRatio="none" so the diagonal cuts stretch proportionally.
        The dashboard mock is anchored to right:0 so it always sits at the
        right edge of the shape area regardless of viewport width.
      */}
      <section
        className="hidden xl:block w-full bg-white"
        style={{ paddingTop: "72px", paddingBottom: "72px" }}
      >
        <div
          style={{
            maxWidth: "1440px",
            margin: "0 auto",
            position: "relative",
            height: "414px",
            overflow: "hidden",
          }}
        >
          {/* Shape + content wrapper — fills the padded area */}
          <div
            style={{
              position: "absolute",
              left: "124px",
              right: "124px",
              top: 0,
              height: "414px",
            }}
          >
            {/* Blue diagonal shape */}
            <svg
              style={{
                position: "absolute",
                inset: 0,
                width: "100%",
                height: "100%",
                display: "block",
              }}
              viewBox="0 0 1192 414"
              preserveAspectRatio="none"
              fill="none"
            >
              <path d={svgPaths.p30f7d480} fill="#4640DE" />
            </svg>

            {/* CTA text */}
            <div
              style={{
                position: "absolute",
                left: "70px",
                top: "93px",
                display: "flex",
                flexDirection: "column",
                alignItems: "flex-start",
                gap: "24px",
              }}
            >
              <h2
                style={{
                  fontFamily: "'Clash Display', sans-serif",
                  fontWeight: 600,
                  fontSize: "48px",
                  lineHeight: 1.1,
                  color: "white",
                  width: "364px",
                  margin: 0,
                  fontFeatureSettings: "'cv11'",
                }}
              >
                Start posting jobs today
              </h2>
              <p
                style={{
                  fontFamily: "'Epilogue', sans-serif",
                  fontWeight: 500,
                  fontSize: "16px",
                  lineHeight: 1.6,
                  color: "white",
                  width: "364px",
                  margin: 0,
                }}
              >
                Start posting jobs for only $10.
              </p>
              <button
                style={{
                  background: "white",
                  color: "#4640DE",
                  fontFamily: "'Epilogue', sans-serif",
                  fontWeight: 700,
                  fontSize: "16px",
                  lineHeight: 1.6,
                  padding: "12px 24px",
                  border: "2px solid white",
                  cursor: "pointer",
                  display: "block",
                }}
              >
                Sign Up For Free
              </button>
            </div>

            {/* Dashboard mock — anchored to the right edge of the shape area */}
            <div
              style={{
                position: "absolute",
                right: 0,
                top: "68px",
                width: "634px",
                height: "346px",
                boxShadow: "0 8px 48px rgba(0,0,0,0.24)",
                overflow: "hidden",
              }}
            >
              <DashboardMock />
            </div>
          </div>
        </div>
      </section>

      {/*      Mobile / Tablet (< 1280px)      */}
      <section className="xl:hidden relative w-full overflow-hidden">
        {/* Clipped blue background — diagonal cuts at top-left and bottom-right */}
        <div
          className="absolute inset-0 z-0"
          style={{
            background: "#4640DE",
            clipPath:
              "polygon(96px 0%, 100% 0%, 100% calc(100% - 72px), calc(100% - 96px) 100%, 0% 100%, 0% 72px)",
          }}
        />

        {/* CTA text — centered */}
        <div
          className="relative z-[1] px-6 flex flex-col items-center text-center gap-5"
          style={{ paddingTop: "88px", paddingBottom: "28px" }}
        >
          <h2
            style={{
              fontFamily: "'Clash Display', sans-serif",
              fontWeight: 600,
              fontSize: "36px",
              lineHeight: 1.15,
              color: "white",
              margin: 0,
              fontFeatureSettings: "'cv11'",
            }}
          >
            Start posting jobs today
          </h2>
          <p
            style={{
              fontFamily: "'Epilogue', sans-serif",
              fontWeight: 500,
              fontSize: "16px",
              lineHeight: 1.6,
              color: "white",
              margin: 0,
            }}
          >
            Start posting jobs for only $10.
          </p>
          <button
            style={{
              background: "white",
              color: "#4640DE",
              fontFamily: "'Epilogue', sans-serif",
              fontWeight: 700,
              fontSize: "16px",
              lineHeight: 1.6,
              padding: "14px 24px",
              border: "none",
              cursor: "pointer",
              width: "100%",
              display: "block",
            }}
          >
            Sign Up For Free
          </button>
        </div>

        {/* Dashboard mock preview — scaled to fit mobile width */}
        <div
          className="relative z-[1] mx-4 overflow-hidden rounded-t-lg shadow-2xl"
          style={{ height: "195px" }}
        >
          <div
            style={{
              width: "634px",
              height: "346px",
              transform: "scale(0.542)",
              transformOrigin: "top left",
              position: "absolute",
              top: 0,
              left: 0,
            }}
          >
            <DashboardMock />
          </div>
        </div>

        {/* Bottom padding matches the bottom diagonal cut height */}
        <div className="relative z-[1]" style={{ height: "72px" }} />
      </section>
    </>
  );
}
