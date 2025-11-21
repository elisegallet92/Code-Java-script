let chevalierbleu = {name : "ChevalierBleu", Hp : 100, attack : 15, Presicion : 0.8}
let chevalierrouge = {name : "ChevalierRouge", Hp : 90, attack : 16, Presicion : 0.8}
let touch = 1

function attaquer(attacker, defender) {
    
    defender.Hp -= attacker.attack
}   

function presicion(attacker,defender) {
    touched = Math.random()
   if (attacker.Presicion > touched) {
    console.log(attacker.name,"a touché !")
    attaquer(attacker,defender)
    console.log(defender.name, "a", defender.Hp,"hp et", attacker.name, "a", attacker.Hp,"hp .")
   } else {
        console.log(attacker.name, "a raté son attaque.")
        console.log(attacker.name, "a", attacker.Hp,"hp et", defender.name, "a", defender.Hp,"hp .")
}
}

while(chevalierbleu.Hp > 0 && chevalierrouge.Hp > 0) {
    presicion(chevalierbleu, chevalierrouge)
    if(chevalierrouge.Hp <= 0 || chevalierbleu.Hp <= 0) {
        console.log("Le comabt est terminé.")
        break;
    } else {
    
    presicion(chevalierrouge, chevalierbleu)
    }
    if(chevalierbleu.Hp <= 0 || chevalierrouge.Hp <= 0) {
        console.log("Le comabt est terminé.")
    } else {
        
    }
}
