
require("dotenv").config();
const express=require("express"),cors=require("cors"),fs=require("fs"),path=require("path");
const app=express(),port=process.env.PORT||4000,dir=path.join(__dirname,"data");
app.use(cors({origin:process.env.FRONTEND_ORIGIN||"http://localhost:3000"}));app.use(express.json());
function read(file,fallback){const p=path.join(dir,file);if(!fs.existsSync(p))fs.writeFileSync(p,JSON.stringify(fallback,null,2));try{return JSON.parse(fs.readFileSync(p,"utf8"))}catch{return fallback}}
function write(file,data){const p=path.join(dir,file),t=p+".tmp";fs.writeFileSync(t,JSON.stringify(data,null,2));fs.renameSync(t,p)}
const apps=()=>read("apps.json",[]),saved=()=>read("saved.json",[]);
app.get("/api/health",(_,r)=>r.json({status:"ok"}));
app.get("/api/apps",(q,r)=>{let a=apps(),s=String(q.query.q||"").toLowerCase(),c=String(q.query.category||"").toLowerCase();if(s)a=a.filter(x=>(x.name+" "+x.category+" "+x.developer+" "+x.description).toLowerCase().includes(s));if(c&&c!=="all")a=a.filter(x=>x.category.toLowerCase()===c);r.json(a)});
app.get("/api/apps/:id",(q,r)=>{let a=apps().find(x=>x.id===q.params.id);a?r.json(a):r.status(404).json({error:"App not found"})});
app.get("/api/categories",(_,r)=>r.json(["All",...new Set(apps().map(x=>x.category))]));
app.get("/api/saved",(_,r)=>r.json(saved()));
app.post("/api/saved/:id",(q,r)=>{if(!apps().some(x=>x.id===q.params.id))return r.status(404).json({error:"App not found"});let s=saved();if(!s.includes(q.params.id))s.push(q.params.id);write("saved.json",s);r.json({saved:s})});
app.delete("/api/saved/:id",(q,r)=>{let s=saved().filter(x=>x!==q.params.id);write("saved.json",s);r.json({saved:s})});
app.listen(port,()=>console.log(`SaveStore API running at http://localhost:${port}`));
