export default function PageBackground() {
  return (
     <div
      className="fixed inset-0 -z-10 bg-center"
      style={{
        backgroundImage: "url('/images/bg.png')",
      }}
    />
  );
}