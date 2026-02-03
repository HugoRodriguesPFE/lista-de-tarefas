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
            let index = $(this).parent().index();
            tarefas[index].concluida = !tarefas[index].concluida;
            atualizaTabela();
        });


    })

    


})
function adicionaLinha(){
    const inputNomeDaTarefa = document.getElementById('nova-tarefa');
    const nome = inputNomeDaTarefa.value;

    if(tarefas.find(tarefa => tarefa.texto ===nome)){
        alert(`a tarefa: ${nome} ja foi inserido`);
    }else{
        tarefas.push({texto: nome, concluida: false});
    }

    inputNomeDaTarefa.value = '';

}

function atualizaTabela(){
    const corpoTabela = document.querySelector('tbody');
    corpoTabela.innerHTML ='';
    tarefas.forEach(function(tarefa){
        let tr = document.createElement('tr');
        let td = document.createElement('td');
        td.textContent = tarefa.texto;

        if (tarefa.concluida){
            td.style.textDecoration = 'line-through';
        }else{
            td.style.textDecoration = 'none';
        }

        tr.appendChild(td);
        corpoTabela.appendChild(tr);
    });
}


