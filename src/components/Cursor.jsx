// import { useEffect, useState } from "react"

// const Cursor = () => {
//   const [position, setPosition] = useState({ x: 0, y: 0 })

//   useEffect(() => {
//     const moveCursor = (e) => {
//       setPosition({ x: e.clientX, y: e.clientY })
//     }

//     window.addEventListener("mousemove", moveCursor)

//     return () => {
//       window.removeEventListener("mousemove", moveCursor)
//     }
//   }, [])

//   return (
//     <div
//       className="fixed top-0 left-0 pointer-events-none z-50"
//       style={{
//         transform: `translate(${position.x}px, ${position.y}px)`
//       }}
//     >
//       <svg
//         width="28"
//         height="28"
//         viewBox="0 0 24 24"
//         xmlns="http://www.w3.org/2000/svg"
//         className="
//           drop-shadow-[0_0_6px_#a855f7]
//           drop-shadow-[0_0_12px_#a855f7]
//           drop-shadow-[0_0_20px_#a855f7]
//         "
//       >
//         <path
//           d="M2 2L2 20L7 15L11 23L14 22L10 14L18 14L2 2Z"
//           fill="black"
//           stroke="#a855f7"
//           strokeWidth="1.6"
//         />
//       </svg>
//     </div>
//   )
// }

// export default Cursor
