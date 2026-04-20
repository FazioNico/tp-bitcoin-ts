
document.querySelector<HTMLDivElement>("#app")!.innerHTML = `
  <h1>Hello Vite + TypeScript!</h1>
  <button id="btn">Get BTC price</button>
  <p id="result"></p>
`;

// add event listener on btn and call function to get BTC price
// add BTC price into the DOM (#result element)
document
  .querySelector<HTMLDivElement>("#btn")!
  .addEventListener("click", async () => {
    const price = await getBTCPrice();
    document.querySelector<HTMLDivElement>("#result")!.innerHTML =
      `BTC price is: ${price}`;
  });

// function to get BTC price using Coingeeko API
const getBTCPrice = async (): Promise<number> => {
  // API url
  const url: string = "https://api.coingecko.com/api/v3/coins/bitcoin";
  // call API using fetch()
  const request: Response = await fetch(url);
  const reponse: APIResponseInterface = await request.json();
  // extract response from JSON
  const price: number = reponse.market_data.current_price.usd;
  // return price value as number
  return price;
};

export interface APIResponseInterface {
  market_data: MarketDataInterface;
}

export interface MarketDataInterface {
  current_price: { [key: string]: number };
}
