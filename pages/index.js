export default function Home() {
  return (
    <iframe
      src="/api/proxy"
      style={{ border: "none", width: "100%", height: "100vh" }}
      title="Wrapped Proxy"
    />
  );
}
