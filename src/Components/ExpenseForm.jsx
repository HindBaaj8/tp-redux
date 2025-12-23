import { useDispatch } from "react-redux";
import { ajouterDepense } from "../Redux/ActionsCreators";

export default function ExpenseForm() {
    const dispatch = useDispatch();

    const handleSubmit = (e) => {
        e.preventDefault();
        const titre = e.target.titre.value;
        const montant = e.target.montant.value;

        if (!titre || !montant) return;
        dispatch(ajouterDepense({
            id: Date.now(),
            nom: titre,
            montant: Number(montant)
        }));

        e.target.titre.value = "";
        e.target.montant.value = "";
    };

    return (
        <form onSubmit={handleSubmit}>
            <input
                type="text"
                name="titre"
                placeholder="Titre de dépense"
            />
            <input
                type="number"
                name="montant"
                placeholder="Montant"
            />
            <button type="submit">Ajouter Dépense</button>
        </form>
    );
}
