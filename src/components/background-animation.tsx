'use client';

export function BackgroundAnimation() {
  return (
    <div className="fixed top-0 left-0 w-full h-full overflow-hidden z-0 pointer-events-none">
      <div className="absolute w-[40rem] h-[40rem] rounded-full bg-primary/10 -top-40 -left-60 animate-[move-1_45s_ease-in-out_infinite] filter blur-3xl opacity-40"></div>
      <div className="absolute w-[30rem] h-[30rem] rounded-full bg-accent/10 -bottom-20 -right-20 animate-[move-2_35s_ease-in-out_infinite] filter blur-3xl opacity-30"></div>
      <div className="absolute w-[25rem] h-[25rem] rounded-md bg-primary/5 top-1/4 left-1/3 animate-[move-2_55s_ease-in-out_infinite] filter blur-2xl opacity-20"></div>
      <div className="absolute w-[20rem] h-[20rem] rounded-full bg-accent/5 top-1/2 right-1/4 animate-[move-1_50s_ease-in-out_infinite_reverse] filter blur-3xl opacity-20"></div>
      <div className="absolute w-[15rem] h-[15rem] rounded-full bg-primary/10 bottom-1/4 left-1/4 animate-[move-1_40s_ease-in-out_infinite_4s] filter blur-2xl opacity-30"></div>
      <div className="absolute w-[35rem] h-[35rem] rounded-md bg-accent/10 -bottom-80 left-10 animate-[move-3_60s_ease-in-out_infinite] filter blur-3xl opacity-20"></div>
      <div className="absolute w-[30rem] h-[30rem] rounded-full bg-primary/10 -top-80 right-40 animate-[move-4_50s_ease-in-out_infinite_reverse] filter blur-3xl opacity-15"></div>
    </div>
  );
}
