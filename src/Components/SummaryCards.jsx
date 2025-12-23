import { useSelector } from "react-redux";

export default function SummaryCards(){
    const state = useSelector(s => s);

    const totalDepenses = state.expenses.reduce((sum, d) => sum + d.montant, 0);
    const ecart = state.budget - totalDepenses;
    const ecartStyle = ecart >= 0 
        ? { background: "#5cf69e", border: "5px solid #29e379" }
        : { background: "#ef4444", border: "5px solid #be123cff" };
    
    
        return(
        <>
        <div className="summary-cards-container">
            <div className="card-budget">
            <p>Budget</p>
            <p>{state.budget}</p>
        </div>
        <div className="card-depenses">
            <p>Depenses</p>
            <p>{totalDepenses}</p>
        </div>
        <div className="card-ecart" style={ecartStyle}>
            <p>Ecart</p>
            <p>{ecart}</p>
        </div>
        </div>
        
        </>
    )
}
