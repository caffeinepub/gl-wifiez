export default function SparkleBackdrop() {
  return (
    <>
      <div className="fixed inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-950/20 via-purple-950/20 to-black"></div>
        <img
          src="/assets/generated/sparkles-overlay.dim_1600x900.png"
          alt=""
          className="absolute inset-0 w-full h-full object-cover opacity-30 mix-blend-screen"
        />
      </div>
      <div className="fixed inset-0 z-0 pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl"></div>
      </div>
    </>
  );
}
