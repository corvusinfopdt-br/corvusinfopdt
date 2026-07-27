//======================================
// ST CURSOS - PERMISSIONS
//======================================

function ehAdmin() {

    return obterCargoAtual() === CARGOS.ADMIN;

}

function ehUsuario() {

    return obterCargoAtual() === CARGOS.USUARIO;

}

function temPermissao(cargo) {

    return obterCargoAtual() === cargo;

}

function podeVerPainelAdmin() {

    return ehAdmin();

}