let G=require("fs"),f=G.readdirSync("/input")[0]
G.mkdirSync("/output",{recursive:!0})
G.writeFileSync("/output/"+f.slice(0,-3)+".out",G.readFileSync("/input/"+f,"utf8").trim().split("\n").slice(1).map(l=>l.replace(/(.)\1*/g,(m,c)=>m.length+c)).join("\n")+"\n")
