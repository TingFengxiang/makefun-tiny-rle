let F=require("fs"),f=F.readdirSync("/input")[0]
F.mkdirSync("/output",{recursive:!0})
F.writeFileSync("/output/"+f.slice(0,-3)+".out",F.readFileSync("/input/"+f,"utf8").trim().split("\n").slice(1).map(l=>l.replace(/(.)\1*/g,(m,c)=>m.length+c)).join("\n")+"\n")
