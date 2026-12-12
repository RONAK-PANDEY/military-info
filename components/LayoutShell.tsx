import SiteHeader from "@/components/SiteHeader";
import Footer from "@/components/Footer";
import ChatWidget from "@/components/ChatWidget";

export default function LayoutShell({ children }: { children: React.ReactNode }) {
  return <><SiteHeader/><main className="page-main">{children}</main><Footer/><ChatWidget/></>;
}
