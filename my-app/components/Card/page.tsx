import Link from "next/link";

const Card = ({ buttonText, route }: { buttonText: string; route: string }) => {
  return (
    <Link href={route}>
      <div className="w-full   bg-[#1978E5] p-6 rounded-[12px] cursor-pointer hover:bg-[#156BC2] transition-colors">
        <p className="text-center text-white text-sm sm:text-base md:text-lg lg:text-xl font-medium">
          {buttonText}
        </p>
      </div>
    </Link>
  );
};

export default Card;