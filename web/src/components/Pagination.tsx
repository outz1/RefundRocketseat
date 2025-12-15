import { Button } from "./Button";
import leftSvg from "../assets/left.svg";
import rightSvg from "../assets/right.svg";

type Props = {
  current: number;
  total: number;
  onNext: () => void;
  onPrevious: () => void;
};

export function Pagination({ current, total }: Props) {
  return (
    <div className="flex flex-1 justify-center items-center gap-2">
      <Button variant="iconSmall">
        <img src={leftSvg} alt="Página anterior" />
      </Button>
      
      <span className="text-md text-gray-200 mt-2">
        {current} / {total}
      </span>

      <Button variant="iconSmall" className="mt-2">
        <img src={rightSvg} alt="Próxima página" />
      </Button>
    </div>
  );
}
