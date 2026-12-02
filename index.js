// Segitga Sama Kaki
for(let x = 0; x < 5; x++){
    let space = "";
    for(let y = 5; y > x; y--){
        space += " "
    }
    let icon = "";
    for(let z = 0; z <= x; z++){
        icon += "*" + " "
    }
    console.log(space + icon)
}

console.log("\n")

// Segitga Siku Siku Terbalik
for(let x = 0; x < 5; x++){
    let icon = ""
    for(let y = 5; y > x; y--){
        icon += "*"
    }
    console.log(icon)
}

console.log("\n")

// Persegi
for(let x = 0; x < 5; x++){
    let icon = ""
    for(let y = 0; y < 5; y++){
        if(x === 0 || x === 4 || y === 0 || y === 4){
            icon += "* "
        }
        else {
            icon += "  "
        }
    }
    console.log(icon)
}

console.log("\n")

// Checkbox
for(let x = 0; x < 5; x++){
    let icon = ""
    for(let y = 0; y < 5; y++){
        if(x === 0 || x === 4 || y === 0 || y === 4 || x === y || y === 4 - x){
            icon += "* "
        }
        else {
            icon += "  "
        }
    }
    console.log(icon)
}
