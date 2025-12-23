import { useDispatch } from "react-redux";
import { changerBudget } from "../Redux/ActionsCreators";

export default function BudgetForm() {
    const dispatch = useDispatch();

    const handleSubmit = (e) => {
        e.preventDefault();
        const newBudget = e.target.budget.value;
        dispatch(changerBudget(newBudget));
        e.target.budget.value = ""; 
    };

    return (
        <form onSubmit={handleSubmit}>
            <input
                type="number"
                name="budget"
                placeholder="Donner votre budget"
            />
            <button type="submit">Ajouter Budget</button>
        </form>
    );
}
