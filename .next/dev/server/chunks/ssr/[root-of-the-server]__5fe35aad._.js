module.exports = [
"[externals]/framer-motion [external] (framer-motion, esm_import)", ((__turbopack_context__) => {
"use strict";

return __turbopack_context__.a(async (__turbopack_handle_async_dependencies__, __turbopack_async_result__) => { try {

const mod = await __turbopack_context__.y("framer-motion");

__turbopack_context__.n(mod);
__turbopack_async_result__();
} catch(e) { __turbopack_async_result__(e); } }, true);}),
"[project]/pages/component/Slider.js [ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

return __turbopack_context__.a(async (__turbopack_handle_async_dependencies__, __turbopack_async_result__) => { try {

// "use client";
// import { motion,  useAnimation } from "framer-motion";
// import Image from "next/image";
// import Link from "next/link";
// import { useEffect, useRef } from "react";
// import { useInView } from "framer-motion";
// import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
// import { faAngleDoubleRight } from "@fortawesome/free-solid-svg-icons";
// export default function Hero() {
//   const ref = useRef(null);
//   const controls = useAnimation();
//   const isInView = useInView(ref, { once: false, margin: "-100px" });
//   useEffect(() => {
//     if (isInView) {
//       controls.start("visible");
//     }
//   }, [isInView, controls]);
//   const bgVariants = {
//     hidden: { opacity: 0 },
//     visible: { opacity: 1, transition: { duration: 2 } },
//   };
//   const firstImageVariants = {
//     visible: { opacity: 0, transition: { duration: 2, delay: 2 } }, // fade out after delay
//   };
//   const secondImageVariants = {
//     hidden: { opacity: 0 },
//     visible: { opacity: 1, transition: { duration: 2, delay: 2 } }, // fade in after first image
//   };
//   const threeImageVariants = {
//     hidden: { opacity: 0 },
//     visible: { opacity: 1, transition: { duration: 2, delay: 2 } }, // fade in after first image
//   };
//   return (
//     <>
//      <section className="relative w-full h-screen overflow-hidden" ref={ref}>
//        <motion.div
//         className="absolute inset-0"
//         initial="hidden"
//         animate={controls}
//         variants={firstImageVariants}
//       >
//       <Image
//         src="/assets/images/hero2.jpg" 
//         alt="Men Salon"
//         fill
//         className="object-cover"
//         priority
//       />
//       </motion.div>
//        <motion.div
//         className="absolute inset-0"
//         initial="hidden"
//         animate={controls}
//         variants={threeImageVariants}
//       >
// <Image
//           src="/assets/images/hero3.jpg"
//           alt="Men Salon 2"
//           fill
//           className="object-cover"
//           priority
//         />
//       </motion.div>
//        <motion.div
//         className="absolute inset-0"
//         initial="hidden"
//         animate={controls}
//         variants={secondImageVariants}
//       >
// <Image
//           src="/assets/images/hero3.jpg"
//           alt="Men Salon 2"
//           fill
//           className="object-cover"
//           priority
//         />
//       </motion.div>
//       {/* Dark Overlay */}
//       <div className="absolute inset-0 bg-black/50" />
//       {/* Left Text Content */}
//       <motion.div
//         initial={{ opacity: 0, y: 50 }}
//         animate={{ opacity: 1, y: 0 }}
//         transition={{ duration: 1 }}
//         className="absolute left-16 top-1/2 -translate-y-1/2 text-white max-w-xl"
//       >
//         <p className="text-[22px] tracking-widest mb-2">BEST MEN'S PARLOUR IN YOUR AREA</p>
//         <h1 className="text-5xl md:text-7xl  leading-tight">
//           OWN YOUR <span className="text-[#b48c56]">STYLE</span> <br />
//           EMBRACE YOUR <span className="text-[#b48c56]">POWER</span>
//         </h1>
// <Link href="service">
//         <button className="mt-6 px-6 py-3 border border-white  hover:bg-white hover:text-black transition">
//           More Service 
//            <FontAwesomeIcon icon={faAngleDoubleRight} />
//         </button></Link>
//       </motion.div>
//       <div className="absolute right-10 bottom-60 flex flex-col items-center text-white ">
//         {/* The rotate-180 and vertical-rl classes make the text display vertically */}
//         <span className="text-sm tracking-widest rotate-360 vertical-rl">SCROLL DOWN</span>
//         <motion.div
//           initial={{ height: 0 }}
//           animate={{ height: 60 }}
//           transition={{ duration: 1.2, repeat: Infinity, repeatType: "reverse" }}
//           className="w-[2px] bg-white mt-3 "
//         />
//       </div>
//       <style jsx>{`
//         .vertical-rl {
//           writing-mode: vertical-rl;
//         }
//       `}</style>
//     </section>
//     </>
//   );
// }
__turbopack_context__.s([
    "default",
    ()=>Hero
]);
var __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__ = __turbopack_context__.i("[externals]/react/jsx-dev-runtime [external] (react/jsx-dev-runtime, cjs)");
var __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__ = __turbopack_context__.i("[externals]/react [external] (react, cjs)");
var __TURBOPACK__imported__module__$5b$externals$5d2f$framer$2d$motion__$5b$external$5d$__$28$framer$2d$motion$2c$__esm_import$29$__ = __turbopack_context__.i("[externals]/framer-motion [external] (framer-motion, esm_import)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$image$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/image.js [ssr] (ecmascript)");
var __turbopack_async_dependencies__ = __turbopack_handle_async_dependencies__([
    __TURBOPACK__imported__module__$5b$externals$5d2f$framer$2d$motion__$5b$external$5d$__$28$framer$2d$motion$2c$__esm_import$29$__
]);
[__TURBOPACK__imported__module__$5b$externals$5d2f$framer$2d$motion__$5b$external$5d$__$28$framer$2d$motion$2c$__esm_import$29$__] = __turbopack_async_dependencies__.then ? (await __turbopack_async_dependencies__)() : __turbopack_async_dependencies__;
"use client";
;
;
;
;
function Hero() {
    const images = [
        "/assets/images/hero1.jpg",
        "/assets/images/hero2.jpg",
        "/assets/images/hero3.jpg"
    ];
    const [index, setIndex] = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useState"])(0);
    (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useEffect"])(()=>{
        const interval = setInterval(()=>{
            setIndex((prev)=>(prev + 1) % images.length);
        }, 3000); // change every 3 seconds
        return ()=>clearInterval(interval);
    }, []);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("section", {
        className: "relative w-full h-screen overflow-hidden",
        children: [
            images.map((img, i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$externals$5d2f$framer$2d$motion__$5b$external$5d$__$28$framer$2d$motion$2c$__esm_import$29$__["motion"].div, {
                    className: "absolute inset-0",
                    initial: {
                        opacity: 0
                    },
                    animate: {
                        opacity: index === i ? 1 : 0
                    },
                    transition: {
                        duration: 1.5
                    },
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$image$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__["default"], {
                        src: img,
                        alt: `Slide ${i}`,
                        fill: true,
                        className: "object-cover",
                        priority: i === 0
                    }, void 0, false, {
                        fileName: "[project]/pages/component/Slider.js",
                        lineNumber: 180,
                        columnNumber: 11
                    }, this)
                }, i, false, {
                    fileName: "[project]/pages/component/Slider.js",
                    lineNumber: 173,
                    columnNumber: 9
                }, this)),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                className: "absolute inset-0 bg-black/50"
            }, void 0, false, {
                fileName: "[project]/pages/component/Slider.js",
                lineNumber: 191,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/pages/component/Slider.js",
        lineNumber: 171,
        columnNumber: 5
    }, this);
}
__turbopack_async_result__();
} catch(e) { __turbopack_async_result__(e); } }, false);}),
"[project]/pages/index.js [ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

return __turbopack_context__.a(async (__turbopack_handle_async_dependencies__, __turbopack_async_result__) => { try {

__turbopack_context__.s([
    "default",
    ()=>Home
]);
var __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__ = __turbopack_context__.i("[externals]/react/jsx-dev-runtime [external] (react/jsx-dev-runtime, cjs)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$image$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/image.js [ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$pages$2f$component$2f$Slider$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/pages/component/Slider.js [ssr] (ecmascript)");
var __turbopack_async_dependencies__ = __turbopack_handle_async_dependencies__([
    __TURBOPACK__imported__module__$5b$project$5d2f$pages$2f$component$2f$Slider$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__
]);
[__TURBOPACK__imported__module__$5b$project$5d2f$pages$2f$component$2f$Slider$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__] = __turbopack_async_dependencies__.then ? (await __turbopack_async_dependencies__)() : __turbopack_async_dependencies__;
;
;
;
function Home() {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$pages$2f$component$2f$Slider$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__["default"], {}, void 0, false, {
            fileName: "[project]/pages/index.js",
            lineNumber: 18,
            columnNumber: 6
        }, this)
    }, void 0, false, {
        fileName: "[project]/pages/index.js",
        lineNumber: 17,
        columnNumber: 5
    }, this);
}
__turbopack_async_result__();
} catch(e) { __turbopack_async_result__(e); } }, false);}),
"[externals]/next/dist/shared/lib/no-fallback-error.external.js [external] (next/dist/shared/lib/no-fallback-error.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/shared/lib/no-fallback-error.external.js", () => require("next/dist/shared/lib/no-fallback-error.external.js"));

module.exports = mod;
}),
];

//# sourceMappingURL=%5Broot-of-the-server%5D__5fe35aad._.js.map