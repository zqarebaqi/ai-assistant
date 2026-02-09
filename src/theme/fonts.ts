import localFont from "next/font/local";

export const dana = localFont({
  src: [
    {
      path: "../../public/fonts/dana/woff2/Dana-Thin.woff2",
      weight: "100",
      style: "normal",
    },
    {
      path: "../../public/fonts/dana/woff2/Dana-Ultralight.woff2",
      weight: "200",
      style: "normal",
    },
    {
      path: "../../public/fonts/dana/woff2/Dana-Light.woff2",
      weight: "300",
      style: "normal",
    },
    {
      path: "../../public/fonts/dana/woff2/Dana-Regular.woff2",
      weight: "400",
      style: "normal",
    },
    {
      path: "../../public/fonts/dana/woff2/Dana-Medium.woff2",
      weight: "500",
      style: "normal",
    },
    {
      path: "../../public/fonts/dana/woff2/Dana-DemiBold.woff2",
      weight: "600",
      style: "normal",
    },
    {
      path: "../../public/fonts/dana/woff2/Dana-Bold.woff2",
      weight: "700",
      style: "normal",
    },
    {
      path: "../../public/fonts/dana/woff2/Dana-ExtraBold.woff2",
      weight: "800",
      style: "normal",
    },
    {
      path: "../../public/fonts/dana/woff2/Dana-Black.woff2",
      weight: "900",
      style: "normal",
    },
  ],
  variable: "--font-dana",
  display: "swap",
});
