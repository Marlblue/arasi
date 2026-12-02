import NotFoundView from "@/components/NotFoundView";

// Untuk notFound() dari halaman di dalam (site), misalnya /artikel/slug-yang-tidak-ada. Layout
// (site) sudah memasang SiteShell; kalau jatuh ke app/not-found.tsx, header tampil dua kali.
export default function NotFound() {
  return <NotFoundView />;
}
