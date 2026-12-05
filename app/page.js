import Image from "next/image";
import TopLogo from "../images/top-logo.png";

export default function Page() {
  return (
    <main
      id="main"
      className="flex h-dvh w-full flex-col items-center justify-center gap-4 px-[10%] text-center"
    >
      <div className="flex w-full justify-center pb-px">
        <Image
          src={TopLogo}
          alt="Dinopianito"
          priority
          className="mt-5 h-auto w-[400px]"
        />
      </div>
      <div className="mb-5 flex w-full">
        <canvas
          id="first-canvas"
          width={600}
          height={400}
          className="mx-auto inline rounded-[15px] border-4 border-[#e00027] bg-[url(/assets/img/loading.png)] bg-[length:600px_400px]"
        />
      </div>
    </main>
  );
}
