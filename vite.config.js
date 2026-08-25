//importar a função de configuração do vite
import { defineConfig } from "vite";

//importar o plugin oficial do tailwind para o vite
import tailwindcss from "tailwindcss/vite";

//exportar a configuração do projeto
export default defineconfig({
    //lista de plugins utilizados pelo vite
    plugins: [
        tailwindcss()
    ]
})