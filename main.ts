let F=require("fs"),n=F.readdirSync("/input")[0]
F.mkdirSync("/output",{recursive:!0})
F.writeFileSync("/output/"+n.slice(0,-3)+".out",F.readFileSync("/input/"+n,"utf8").trim().split("\n").slice(1).map(l=>l.replace(/(.)\1*/g,(x,y)=>x.length+y)).join("\n")+"\n")
