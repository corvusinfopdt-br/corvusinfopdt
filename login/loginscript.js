
window.onload = () => {

    google.accounts.id.initialize({

        client_id: "1061744353909-3u9e77ad98hbgb83ol61o3egdvtkfflb.apps.googleusercontent.com",

        callback: respostaGoogle

    });

    google.accounts.id.renderButton(

        document.getElementById("google-login"),

        {

            theme: "outline",

            size: "large",

            shape: "pill",

            width: 350,

            text: "signin_with"

        }

    );

}

async function respostaGoogle(resposta) {

    console.log("Entrou na respostaGoogle");

    const dados = JSON.parse(atob(resposta.credential.split(".")[1]));

    const usuario = {

        nome: dados.name,

        email: dados.email,

        foto: dados.picture

    };

    try {

        const resultado = await api.login(usuario);

        usuario.cargo = resultado.cargo;

        atualizarSessao(usuario);

        console.log(resultado);

    } catch (erro) {

        console.error(erro);

        return;

    }

    console.log(usuario);

    window.location.href = "../index.html";

}