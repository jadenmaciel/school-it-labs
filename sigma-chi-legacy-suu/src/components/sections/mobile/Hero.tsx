export default function Hero() {
  return (
    <section className="relative flex flex-col">
      <div className="flex-grow flex flex-col justify-center items-center text-center py-6">
        <div className="w-full">
          <img
            src="/assets/mainName.png"
            alt="Rush Sigma Chi"
            className="w-full max-w-[400px] h-auto mx-auto"
          />
        </div>
        <div className="mt-4">
          <h2 className="font-black text-5xl">2025 FALL</h2>
          <h2 className="font-black text-5xl mt-2">RUSH WEEK</h2>
        </div>
      </div>
    </section>
  );
}


