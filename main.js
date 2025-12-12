const form = document.getElementById("form-tarefa");
const tarefas = [];
let linhas = '';
$(document).ready(function(){
    $('header button').click(function(){
        $('form').slideDown();
    })

    

    $('#botao-cancelar').click(function(){
        $('form').slideUp();
    })

    $('form').on('submit', function(e){
        e.preventDefault();
        const novaTarefa = $('#nova-tarefa').val();
        $(adicionaLinha());
        $(atualizaTabela());

        $('tbody').on('click', 'td', function(){
            $(this).css('text-decoration', 'line-through');
        });


    })

    


})
function adicionaLinha(){
    const inputNomeDaTarefa = document.getElementById('nova-tarefa');

    if(tarefas.includes(inputNomeDaTarefa.value)){
        alert(`a tarefa: ${inputNomeDaTarefa.value} ja foi inserido`);
    }else{
        tarefas.push(inputNomeDaTarefa.value);

        let linha = '<tr>'
        linha += `<td>${inputNomeDaTarefa.value}</td>`;
        linha += '</tr>';

    linhas += linha
    }

    inputNomeDaTarefa.value = '';

}

function atualizaTabela(){
    const corpoTabela = document.querySelector('tbody');
    corpoTabela.innerHTML = linhas;
}


