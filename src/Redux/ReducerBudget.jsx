const initial_state = {
    budget: 0,
    expenses: []
};

export default function ReducerBudget(state = initial_state, action){
    switch(action.type){
        case "CHANGER_BUDGET":
            return { ...state, budget: action.payload };

        case "AJOUTER_DEPENSE":
            return { ...state, 
                expenses: [...state.expenses, action.payload] 
            };

        case "SUPPRIMER_DEPENSE":
            return { 
                ...state, 
                expenses: state.expenses.filter(d => d.id !== action.payload) 
            };

        default:
            return state;
    }
}
