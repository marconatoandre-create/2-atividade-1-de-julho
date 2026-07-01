/**
 * Lógica do Blog - Alternância dinâmica de Tema
 */
document.addEventListener("DOMContentLoaded", () => {
    const themeBtn = document.getElementById("toggle-theme-btn");
    
    // Escuta o clique no botão para alternar a classe do tema no body
    themeBtn.addEventListener("click", () => {
        // Alterna a classe '.tema-escuro' no elemento principal <body>
        document.body.classList.toggle("tema-escuro");
        
        // Opcional: Altera o texto do botão dinamicamente para melhorar a UX
        if (document.body.classList.contains("tema-escuro")) {
            themeBtn.innerText = "Modo Claro";
        } else {
            themeBtn.innerText = "Modo Escuro";
        }
    });
});
