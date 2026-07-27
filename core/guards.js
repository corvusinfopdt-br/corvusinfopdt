//======================================
// ST CURSOS - GUARDS
//======================================



function protegerAdmin(){

    if (!estaLogado()) {

        window.location.href = ROTAS.LOGIN;

        return;

    }

    if (!ehAdmin()) {

        window.location.href = ROTAS.HOME;

        return;
    }

}