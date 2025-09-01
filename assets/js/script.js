//simulaçao de envio de formulário com a função reset. 
function enviaForm(){
    const form = document.getElementById('form');
    if (form){
        form.reset();
    }else{
        console.error('Formulário não encontrado!')
    }
}