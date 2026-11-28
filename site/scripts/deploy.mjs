// Copia o resultado do build (site/dist) para a raiz do repositório,
// que é o que o GitHub Pages publica. Uso: npm run deploy
import { cpSync, existsSync, mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs"
import path from "node:path"

const site = path.resolve(import.meta.dirname, "..")
const dist = path.join(site, "dist")
const raiz = path.resolve(site, "..")

if (!existsSync(path.join(dist, "index.html"))) {
  console.error("dist/index.html não existe. Rode `npm run build` antes.")
  process.exit(1)
}

// remove a versão anterior (index.html e assets com hash antigo)
rmSync(path.join(raiz, "assets"), { recursive: true, force: true })
rmSync(path.join(raiz, "index.html"), { force: true })

for (const nome of readdirSync(dist)) {
  cpSync(path.join(dist, nome), path.join(raiz, nome), { recursive: true })
}
mkdirSync(raiz, { recursive: true })
writeFileSync(path.join(raiz, ".nojekyll"), "")
console.log("Publicado em", raiz)
