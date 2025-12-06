// import "@/styles/globals.css";
// import Header from "./component/Header";
// import Footer from "./component/Footer";
// import { Inter, Staatliches } from 'next/font/google';
// // import { Kosugi_Maru, Inter } from "next/font/google";

// const staatliches = Staatliches({
//   weight: '400', 
//   subsets: ['latin'], 
//   display: 'swap', 
//   variable: '--font-staatliches', // Header Font Variable
// });

// const inter = Inter({
//   subsets: ['latin'], 
//   display: 'swap',
//   variable: '--font-inter', // Body Font Variable
// });

// export default function App({ Component, pageProps }) {
//   return (
//     <>
//    <div className={`${inter.variable} ${staatliches.variable}`}>
//     <Header/>
    
//   <Component {...pageProps} />
//     <Footer/>
//     </div>
//     </>
//   );
// }

import "@/styles/globals.css";
import Header from "@/component/Header";
import Footer from "@/component/Footer";
import { Inter, Anton_SC } from "next/font/google";

// Body Font → Inter
const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
});

// Heading Font → Anton SC
const anton = Anton_SC({
  weight: "400",
  subsets: ["latin"],
  display: "swap",
  variable: "--font-anton",
});

export default function App({ Component, pageProps }) {
  return (
    <div className={`${inter.variable} ${anton.variable}`}>
      <Header />
      <Component {...pageProps} />
      <Footer />
    </div>
  );
}
