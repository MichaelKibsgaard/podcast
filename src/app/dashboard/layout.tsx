import { Nav } from "@/components/nav";

export default function DashboardLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <div className="min-h-screen bg-[#030014] relative text-white selection:bg-brand/30">
            {/* Background Gradients */}
            <div className="fixed inset-0 h-full w-full bg-[radial-gradient(#744aff23_1px,transparent_1px)] [background-size:16px_16px] [mask-image:radial-gradient(ellipse_50%_50%_at_50%_50%,#000_60%,transparent_100%)] pointer-events-none"></div>
            <div className="fixed top-[-20%] left-[20%] w-[60%] h-[60%] bg-brand/10 rounded-full blur-[150px] animate-pulse pointer-events-none"></div>

            <Nav />

            <main className="relative z-10 pt-28 pb-12 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto">
                {children}
            </main>
        </div>
    );
}
