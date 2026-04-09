import { useState, useEffect } from 'react';
import DropDownTickers from "./components/DropDownTickers";
import { getStock } from "./services/stockService";
import { Input } from "@/components/ui/input";
import Card from "@/components/Card";

// Container component that arranges children
function Container({ children, layout = "vertical" }) {
  const layoutClasses = {
    vertical: "flex flex-col space-y-4",
    horizontal: "flex flex-row flex-wrap gap-4",
    grid: "grid grid-cols-1 md:grid-cols-2 gap-4",
  };

  return <div className={layoutClasses[layout]}>{children}</div>;
}

function App() {
  const [stock, setStock] = useState(null);
  const [ticker, setTicker] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSearch = async () => {
    if (!ticker) return;

    try {
      setLoading(true);
      const stockData = await getStock(ticker);
      setStock(stockData);
    } catch (error) {
      console.error("Error fetching stock data:", error);
    } finally {
      setLoading(false);
    }
  };

  // useEffect(() =>{
  //   const fetchStock = async () =>{
  //     const stock = await getStock("PETR4");
  //     setStock(stock);
  //   }
  //   fetchStock();
  // }, []);

  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <div className="p-6 flex gap-4">
        <Input
          value={ticker}
          onChange={(e) => setTicker(e.target.value.toUpperCase())}
          placeholder="Pesquise seu ticker..." />
        <button
          onClick={handleSearch}
          className={`px-4 py-1 bg-blue-500 text-white rounded-lg hover:bg-blue-700 transition`}
        >
          Search
        </button>
      </div>

      {loading ? (
        <p>Carregando...</p>
      ) : stock ? (
        <Container layout="grid">
          <Card title={stock.ticker} color="blue">
            <h2>Company: {stock.name}</h2>
            <p>Price: R${stock.price}</p>
          </Card>
        </Container>
      ) : null}

    </div>
  );
}

export default App;