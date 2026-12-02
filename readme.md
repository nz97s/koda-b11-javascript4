# Segitga Sama Kaki 

```mermaid
flowchart TD

start@{ shape: "sm-circ", label: "S"}
x@{ shape: "lean-r", label: "x = 0"}
condi@{ shape: "diamond", label: "x < 5"}
inc@{ shape: "rect", label: "x++"}
space@{ shape: "lean-r", label: "space = \"\"" }
y@{ shape: "rect", label: "y = 5"}
condi2@{ shape: "diamond", label: "y > x"}
inc2@{ shape: "rect", label: "y--"}
space2@{ shape: "rect", label: "space += \" \""}
icon@{ shape: "lean-r", label: "icon =\"\""}
z@{ shape: "lean-r", label: "z = 0"}
condi3@{ shape: "diamond", label: "z <= x"}
inc3@{ shape: "rect", label: "z++"}
icon2@{ shape: "rect", label: "icon += \"*\" + \" \""}
output@{ shape: "lean-r", label: "space + icon"}
stop@{ shape: "framed-circle", label: "St"}

start --> x --> 
condi -- TRUE --> space -->
y --> condi2 -- TRUE --> space2 --> inc2 --> condi2
condi2 -- FALSE --> icon --> z --> condi3 -- TRUE --> icon2 --> inc3 --> condi3
condi3 -- FALSE --> output --> inc --> condi
condi -- FALSE --> stop

```

# Segitiga Terbalik

```mermaid
flowchart TD

start@{ shape: "sm-circ", label: "S"}
x@{ shape: "lean-r", label: "x = 0"}
condi@{ shape: "diamond", label: "x < 5"}
inc@{ shape: "rect", label: "x++"}
icon@{ shape: "lean-r", label: "icon = \"\""}
y@{ shape: "lean-r", label: "y = 5"}
condi2@{ shape: "diamond", label: "y >x"}
inc2@{ shape: "rect", label: "y--"}
icon2@{ shape: "rect", label: "icon =+ \"*\""}
output@{ shape: "lean-r", label: "icon"}
stop@{ shape: "framed-circle", label: "St"}

start --> x -->
condi -- TRUE --> icon --> y --> condi2
condi -- FALSE --> stop
condi2 -- TRUE --> icon2 --> inc2 -->
condi2 -- FALSE --> output --> inc --> condi
```

# Persegi 

```mermaid
flowchart TD

start@{ shape: "sm-circ", label: "S"}
x@{ shape: "lean-r", label: "x = 0"}
condi@{ shape: "diamond", label: "x < 5"}
inc@{ shape: "rect", label: "x++"}
icon@{ shape: "lean-r", label: "icon = \"\""}
y@{ shape: "lean-r", label: "y = 0"}
condi2@{ shape: "diamond", label: "y < 5"}
inc2@{ shape: "rect", label: "y++"}
if@{ shape: "diamond", label: "x === 0 || x === 4 || y === 0 || y === 4"}
icon2@{ shape: "rect", label: "icon += \"* \""}
else@{ shape: "rect", label: "icon += \"  \""}
output@{ shape: "lean-r", label: "icon"}
stop@{ shape: "framed-circle", label: "St"}

start --> x --> 
condi -- TRUE --> icon --> y -->
condi2 -- TRUE --> if -- TRUE --> icon2 --> inc2
if -- FALSE --> else --> inc2 --> condi2
condi2 -- FALSE --> output --> inc --> condi
condi -- FALSE --> stop

```
# Checkbox

```mermaid
flowchart TD

start@{ shape: "sm-circ", label: "S"}
x@{ shape: "lean-r", label: "x = 0"}
condi@{ shape: "diamond", label: "x < 5"}
inc@{ shape: "rect", label: "x++"}
icon@{ shape: "lean-r", label: "icon = \"\""}
y@{ shape: "lean-r", label: "y = 0"}
condi2@{ shape: "diamond", label: "y < 5"}
inc2@{ shape: "rect", label: "y++"}
if@{ shape: "diamond", label: "x === 0 || x === 4 || y === 0 || y === 4 || x === y || y === 4 - x"}
icon2@{ shape: "rect", label: "icon += \"* \""}
else@{ shape: "rect", label: "icon += \"  \""}
output@{ shape: "lean-r", label: "icon"}
stop@{ shape: "framed-circle", label: "St"}

start --> x --> 
condi -- TRUE --> icon --> y -->
condi2 -- TRUE --> if -- TRUE --> icon2 --> inc2
if -- FALSE --> else --> inc2 --> condi2
condi2 -- FALSE --> output --> inc --> condi
condi -- FALSE --> stop

```

