import { CHANGER_BUDGET,AJOUTER_DEPENSE,SUPPRIMER_DEPENSE } from "./ActionsTypes";
export function changerBudget(budget){
    return{type:CHANGER_BUDGET,payload:budget}
}

export function ajouterDepense(depense){
    return {type:AJOUTER_DEPENSE,payload:depense}
}
export function supprimerDepense(id){
   return {type:SUPPRIMER_DEPENSE,payload:id}
 
}