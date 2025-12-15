import { Button } from "../components/Button";
import { Input } from "../components/Input";
import { useState } from "react";
import SearchSvg from "../assets/search.svg";
import { RefundItem } from "../components/refundItem";
import { CATEGORIES } from "../utils/categories";
import { formatCurrency } from "../utils/formatCurrency";
import { Pagination } from "../components/Pagination";

const REFUND_EXAMPLE = {
  id: "123",
  username: "Eduardo",
  category: "Alimentação",
  amount: formatCurrency(34.5),
  categoryImg: CATEGORIES["food"].icon,
};

export function Dashboard() {
  const [name, setName] = useState("");
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(10);

  function FetchRefound(e: React.FormEvent) {
    e.preventDefault();
    console.log(name);
  }

  function handlePageChange(action: "next" | "previous") {
    setPage((prevPage) => {
      if (action === "next" && prevPage < totalPages) {
        return prevPage + 1;
      }

      if (action === "previous" && prevPage > 1) {
        return prevPage - 1;
      }

      return prevPage;
    });
  }

  return (
    <div className="bg-gray-500 rounded-xl p-10 md:min-w[768] ml-36 mr-36">
      <h1 className="text-gray-100 font-bold text-2xl flex-1 ">Solicitações</h1>

      <form
        onSubmit={FetchRefound}
        className="flex flex-1 items-center justify-between pb-6 mt-6 border-b-2 border-gray-400 md:flex-row gap-3"
      >
        <Input
          placeholder="Buscar por solicitação"
          onChange={(e) => setName(e.target.value)}
        />
        <Button type="submit" variant="icon">
          <img src={SearchSvg} alt="ícone de busca" className="w-5" />
        </Button>
      </form>

      <div className="mt-6 flex flex-col gap-4 max-h-85.5 overflow-y-scroll">
        <RefundItem data={REFUND_EXAMPLE} />
      </div>

      <Pagination
        current={page}
        total={totalPages}
        onNext={() => handlePageChange("next")}
        onPrevious={() => handlePageChange("previous")}
      />
    </div>
  );
}
