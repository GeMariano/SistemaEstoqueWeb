document.addEventListener("DOMContentLoaded", function () {

    const form = document.getElementById("formProduto");

    // ✅ Se existir formulário (página de cadastro)
    if (form) {
        form.addEventListener("submit", function (event) {
            event.preventDefault();

            const nome = document.getElementById("nome").value;
            const preco = document.getElementById("preco").value;
            const quantidade = document.getElementById("quantidade").value;

            if (nome === "" || preco === "" || quantidade === "") {
                alert("Preencha todos os campos!");
                return;
            }

            if (preco <= 0 || quantidade < 0) {
                alert("Valores inválidos!");
                return;
            }

            const produto = {
                nome: nome,
                preco: parseFloat(preco),
                quantidade: parseInt(quantidade)
            };

            fetch("http://localhost:8081/produtos", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(produto)
            })
            .then(response => response.json())
            .then(() => {
                alert("Produto cadastrado com sucesso!");
                form.reset();
            })
            .catch(error => {
                console.error("Erro:", error);
                alert("Erro ao cadastrar produto!");
            });
        });
    }

    // ✅ Chama listagem automaticamente quando existir tabela
    carregarProdutos();

});


// 🔥 FUNÇÃO DE LISTAGEM (PASSO 4)
function carregarProdutos() {
    fetch("http://localhost:8081/produtos")
        .then(response => response.json())
        .then(produtos => {

            const tabela = document.getElementById("tabelaProdutos");

            // Se não estiver na página de lista, não faz nada
            if (!tabela) return;

            tabela.innerHTML = "";

            produtos.forEach(produto => {
                tabela.innerHTML += `
                    <tr>
                        <td>${produto.id}</td>
                        <td>${produto.nome}</td>
                        <td>${produto.quantidade}</td>
                        <td>${produto.preco}</td>
                    </tr>
                `;
            });

        })
        .catch(error => console.error("Erro ao carregar produtos:", error));
}