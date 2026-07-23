// "use client";

// import Link from "next/link";
// import { useState } from "react";

// const IMG_BASE = "https://pswebservice.pujaservices.com//ImageFolder/PujaLatest/Assets/images";
// const PUJA_IMG_BASE = "https://pswebservice.pujaservices.com//ImageFolder/pujas";

// export default function Footer() {
//   const [email, setEmail] = useState("");
//   const [status, setStatus] = useState(null);

//   async function handleSubscribe(e) {
//     e.preventDefault();
//     setStatus("sending");
//     try {
//       const res = await fetch("/subscribe-pujaservices", {
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify({ email }),
//       });
//       if (!res.ok) throw new Error("failed");
//       setStatus("success");
//       setEmail("");
//     } catch {
//       setStatus("error");
//     }
//   }

//   return (
//     <footer
//       id="footer"
//       className="footer footer-1 footer-bg-img"
//       style={{ backgroundImage: `url("${IMG_BASE}/bg/footer-bg.jpg")` }}
//     >
//       <div className="footer-widgets">
//         <div className="footer-middle-wrap footer-overlay-dark">
//           <div className="color-overlay"></div>
//           <div className="container">
//             <div className="row">
//               {/* About */}
//               <div className="col-lg-3 widget text-widget">
//                 <div className="widget-title">
//                   <h3 className="title typo-white">About Puja Services</h3>
//                 </div>
//                 <div className="widget-text margin-bottom-30">
//                   <p>
//                     Puja Services is the leading digital platform for all Hindu devotional needs
//                     and spiritual services.
//                   </p>
//                 </div>
//                 <div className="social-icons">
//                   <a href="https://www.facebook.com/Puja-Services-732343723831037/" className="social-fb">
//                     <span className="ti-facebook"></span>
//                   </a>
//                   <a href="https://twitter.com/puja_services" className="social-twitter">
//                     <span className="ti-twitter"></span>
//                   </a>
//                   <a href="https://www.instagram.com/pujaservicespvtltd/" className="social-instagram">
//                     <span className="ti-instagram"></span>
//                   </a>
//                   <a href="#" className="social-pinterest">
//                     <span className="ti-pinterest"></span>
//                   </a>
//                   <a
//                     href="https://www.youtube.com/channel/UC2Gd-bVQUts9ml0SG3IT2sA"
//                     className="social-youtube"
//                   >
//                     <span className="ti-youtube"></span>
//                   </a>
//                 </div>
//               </div>

//               {/* Quick Links */}
//               <div className="col-lg-3 widget text-widget">
//                 <div className="widget-title">
//                   <h3 className="title typo-white">Quick Links</h3>
//                 </div>
//                 <div className="menu-quick-links">
//                   <ul className="menu">
//                     <li className="menu-item">
//                       <Link href="/pujas">Online Puja Booking</Link>
//                     </li>
//                     <li className="menu-item">
//                       <Link href="/all-temples?pg=1">Temple Puja Booking</Link>
//                     </li>
//                     <li className="menu-item">
//                       <Link href="/pandit-services">Priest Booking</Link>
//                     </li>
//                     <li className="menu-item">
//                       <Link href="/vedhashirwad">Vedic Ashirvaad</Link>
//                     </li>
//                     <li className="menu-item">
//                       <Link href="/contact-us">Contact Us</Link>
//                     </li>
//                   </ul>
//                 </div>
//               </div>

//               {/* Recent pujas */}
//               <div className="col-lg-3 widget recent-posts">
//                 <div className="widget-title">
//                   <h3 className="title typo-white">Pujas</h3>
//                 </div>
//                 <nav>
//                   <ul className="footer-list-posts">
//                     <li>
//                       <div className="side-image">
//                         <Link href="/puja-view/Sri Sathyanarayana Vratham /13">
//                           <img
//                             width="80"
//                             height="80"
//                             src={`${PUJA_IMG_BASE}/sathyanarayanvratham.png`}
//                             className="img-responsive wp-post-image"
//                             alt="Sri Sathyanarayana Vratham"
//                           />
//                         </Link>
//                       </div>
//                       <div className="side-item-text">
//                         <Link href="/puja-view/Sri Sathyanarayana Vratham /13">
//                           Sri Sathyanarayana Vratham
//                         </Link>
//                         <span className="post-date d-block">Every Purnima</span>
//                       </div>
//                     </li>
//                     <li>
//                       <div className="side-image">
//                         <Link href="/puja-view/Sri Kedareshwara Swamy Vratham/15">
//                           <img
//                             width="80"
//                             height="80"
//                             src={`${PUJA_IMG_BASE}/kedharishwaranomu.jpg`}
//                             className="img-responsive wp-post-image"
//                             alt="Sri Kedareshwara Swamy Vratham"
//                           />
//                         </Link>
//                       </div>
//                       <div className="side-item-text">
//                         <Link href="/puja-view/Sri Kedareshwara Swamy Vratham/15">
//                           Sri Kedareshwara Swamy Vratham
//                         </Link>
//                         <span className="post-date d-block">Every Monday</span>
//                       </div>
//                     </li>
//                   </ul>
//                 </nav>
//               </div>

//               {/* Newsletter */}
//               <div className="col-lg-3 widget contact-info-widget">
//                 <div className="widget-title">
//                   <h3 className="title typo-white">Subscribe for Divine Updates!</h3>
//                 </div>
//                 <p>
//                   Stay informed about upcoming pujas, spiritual insights, and special blessings.
//                   Join us and keep your devotion alive!
//                 </p>
//                 <div className="mailchimp-widget-wrap">
//                   <form id="subscribe-form-1" className="subscribe-form bv-form" onSubmit={handleSubscribe}>
//                     <div className="input-group add-on">
//                       <input
//                         type="email"
//                         className="form-control"
//                         name="email"
//                         autoComplete="off"
//                         id="mcemail-1"
//                         placeholder="Email Address"
//                         value={email}
//                         onChange={(e) => setEmail(e.target.value)}
//                         required
//                       />
//                       <div className="input-group-btn">
//                         <button className="btn btn-default subscribe-btn" type="submit">
//                           {status === "sending" ? "..." : "Subscribe"}
//                         </button>
//                       </div>
//                     </div>
//                     {status === "success" && (
//                       <p className="subscribe-status-msg">Thanks for subscribing!</p>
//                     )}
//                     {status === "error" && (
//                       <p className="subscribe-status-msg text-danger">Something went wrong.</p>
//                     )}
//                   </form>
//                 </div>
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>

//       <div className="footer-copyright">
//         <div className="footer-bottom-wrap pad-tb-20 typo-white">
//           <div className="container">
//             <div className="row">
//               <div className="col-md-12">
//                 <ul className="footer-bottom-items pull-left">
//                   <li className="nav-item">
//                     <div className="nav-item-inner">
//                       Copyrights &copy; 2025 <Link href="/">Puja Services</Link>
//                     </div>
//                   </li>
//                 </ul>
//                 <ul className="footer-bottom-items footer-menu pull-right">
//                   <li className="nav-item">
//                     <Link href="/privacy">Privacy</Link>
//                   </li>
//                   <li className="nav-item">
//                     <Link href="/terms-and-conditions">Terms And Conditions</Link>
//                   </li>
//                   <li className="nav-item">
//                     <Link href="/contact-us">Contact Us</Link>
//                   </li>
//                 </ul>
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>
//     </footer>
//   );
// }
