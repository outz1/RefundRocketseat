type Props = React.ComponentProps<"select"> & {
  legend?: string;
};

export function Select({ legend, children, ...rest }: Props) {
  return (
    <fieldset className="flex flex-1 maxh-h-20 focus-within:text-green-100 text-gray-200">
      {legend && (
        <legend className="uppercase text-md mb-2 text-inherit">
          {legend}
        </legend>
      )}
      <select
        className="w-full h-12 rounded-lg border border-gray-300 px-4 text-md text-gray-100 bg-transparent focus:border-green-200 focus:outline-none mt-2"
        {...rest}
      >
        <option value="" disabled hidden>Selecione uma categoria</option>
        {children}
      </select>
    </fieldset>
  );
}
