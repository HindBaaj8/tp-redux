import { useSelector, useDispatch } from "react-redux";
import { supprimerDepense } from "../Redux/ActionsCreators";

export default function ExpenseTable() {
    const expenses = useSelector(state => state.expenses);
    const dispatch = useDispatch();

    return (
        <div>
            <table border="1">
                <thead>
                    <tr>
                        <th>Titre</th>
                        <th>Montant</th>
                        <th>Supprimer</th>
                    </tr>
                </thead>
                <tbody>
                    {expenses.map(exp => (
                        <tr key={exp.id}>
                            <td>{exp.nom}</td>
                            <td>{exp.montant}</td>
                            <td>
                                <button className="buttonSupprimer" onClick={() => dispatch(supprimerDepense(exp.id))}>
                                    Supprimer
                                </button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}
