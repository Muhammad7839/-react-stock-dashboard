# React Stock Price Dashboard

React Stock Price Dashboard is a beginner-friendly React app that displays mock stock prices, filters stocks by search text, and opens a detailed stock view with a seven-day price history chart. The project uses local mock data only and makes no real API calls.

## Component Breakdown

- `Header.jsx`
  - Props: `title`, `subtitle`
  - Renders the app title and a short description at the top of the page.

- `SearchBar.jsx`
  - Props: `value`, `onSearch`
  - Renders a controlled text input. It calls `onSearch` every time the user types.

- `StockCard.jsx`
  - Props: `stock`, `onClick`
  - Renders one stock card with symbol, name, price, sector, change, and change percent. Positive changes are green and negative changes are red.

- `StockGrid.jsx`
  - Props: `stocks`, `onSelect`
  - Renders a responsive grid of `StockCard` components and passes each selected stock back to `App.jsx`.

- `StockDetail.jsx`
  - Props: `stock`, `onClose`
  - Renders the selected stock in a modal overlay with all stock data and a seven-day price history bar chart.

## State Management

All app state lives in `App.jsx` so the child components can stay focused on rendering UI from props.

- `searchQuery` stores the current search text from `SearchBar`.
- `selectedStock` stores the stock object currently shown in the detail modal, or `null` when no modal is open.
- `filteredStocks` stores the stock list after filtering by symbol, company name, or sector.

## Technologies

- React
- Vite
- CSS
- JavaScript

## Local Run Instructions

```bash
npm install
npm run dev
```

## Live Demo

https://muhammad7839.github.io/-react-stock-dashboard/
