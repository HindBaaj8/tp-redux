import logo from './logo.svg';
import './App.css';
import Header from './Components/Header';
import BudgetForm from './Components/BudgetForm';
import ExpenseForm from './Components/ExpenseForm';
import SummaryCards from './Components/SummaryCards';
import ExpenseTable from './Components/ExpenseTable';

function App() {
  return (
    <>
      <Header />
      <div className='card-container'><SummaryCards /></div>
      <div className="main-wrapper">

    <div className="forms-container">
        <BudgetForm />
        <ExpenseForm />
    </div>

    <div className="table-container">
        <ExpenseTable />
    </div>

    </div>

    </>
  );
}


export default App;
