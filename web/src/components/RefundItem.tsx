export type RefundItemProps = {
  id: string;
  username: string;
  category: string;
  amount: string;
  categoryImg: string;
};

type Props = React.ComponentProps<"a"> & {
  data: RefundItemProps;
};

export function RefundItem({ data, ...rest }: Props) {
  return (
    <a
      className="flex items-center gap-3 hover:bg-green-100/20 cursor-pointer rounded-md p-2 transition ease-out"
      {...rest}
    >
      <img
        src={data.categoryImg}
        className="w-8 h-8"
        alt="ícone da categoria"
      />
      <div className="flex flex-col flex-1">
        <strong className=" text-xl text-gray-100">{data.username}</strong>
        <span className=" text-md ">{data.category}</span>
      </div>

      <span className=" text-xl text-gray-100 font-semibold">
        <small className="font-normal">R$</small>
        {data.amount}
      </span>
    </a>
  );
}
