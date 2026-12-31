
import type {Metadata,Viewport} from "next";import "./globals.css";
export const metadata:Metadata={title:"SaveStore — discover apps",description:"Discover useful apps and save your favourites.",manifest:"/manifest.json",appleWebApp:{capable:true,statusBarStyle:"default",title:"SaveStore"}};
export const viewport:Viewport={themeColor:"#ffffff",width:"device-width",initialScale:1};
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="en"><body>{children}</body></html>}
