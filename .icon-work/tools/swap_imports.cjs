const fs=require("fs"),path=require("path");const files=[];
(function w(d){for(const f of fs.readdirSync(d)){const p=path.join(d,f);if(fs.statSync(p).isDirectory())w(p);else if(/\.tsx?$/.test(f))files.push(p)}})("src");
const target=path.resolve("src/design-system/embarpet-icons");let n=0;
for(const f of files){let s=fs.readFileSync(f,"utf8");if(!s.includes('"lucide-react"'))continue;
 let rel=path.relative(path.dirname(path.resolve(f)),target).split(path.sep).join("/");if(!rel.startsWith("."))rel="./"+rel;
 s=s.replace(/from\s*"lucide-react"/g,`from "${rel}"`).replace(/\bLucideIcon\b/g,"EpIcon").replace(/\bLucideProps\b/g,"EpIconProps");
 fs.writeFileSync(f,s);n++;console.log(f,"->",rel)}
console.log(n,"files")
