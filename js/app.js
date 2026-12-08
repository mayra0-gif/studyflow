const titulo = document.getElementById("titulo-principal");

titulo.textContent = "Bem-vinda ao StudyFlow! ❤️";

const menuDisciplinas = document.getElementById("menu-disciplinas");

const secaoDashboard = document.getElementById("secao-dashboard");

const secaoDisciplinas = document.getElementById("secao-disciplinas");
 
const menuDashboard = document.getElementById("menu-dashboard");


menuDisciplinas.addEventListener("click", function(event) {
    event.preventDefault();

    secaoDashboard.hidden = true;
    secaoDisciplinas.hidden = false;
    
     menuDashboard.classList.remove("active");
     menuDisciplinas.classList.add("active");

});


menuDashboard.addEventListener("click", function(event) {
    event.preventDefault();

    secaoDashboard.hidden = false;
    secaoDisciplinas.hidden = true;
    
     menuDisciplinas.classList.remove("active");
     menuDashboard.classList.add("active");
         
});

const btnNovaDisciplina = document.getElementById("btn-nova-disciplina");

const formDisciplina = document.getElementById("form-disciplina");

btnNovaDisciplina.addEventListener("click", function() {
    formDisciplina.hidden = !formDisciplina.hidden;
});

const nomeDisciplina = document.getElementById("nome-disciplina");

const nomeProfessor = document.getElementById("nome-professor");

const disciplinas = JSON.parse(localStorage.getItem("disciplinas")) || [];

console.log(disciplinas);

const listaDisciplinas = document.getElementById("lista-disciplinas");

//---------------------------------------------\\

formDisciplina.addEventListener("submit", function(event) {
       event.preventDefault();

  const disciplina = {
      nome: nomeDisciplina.value,
      professor: nomeProfessor.value
};

       disciplinas.push(disciplina);

       localStorage.setItem("disciplinas", JSON.stringify(disciplinas));

       console.log(disciplinas);

       exibirDisciplinas();
         formDisciplina.reset();

});

//---------------------------------------------\\

   function exibirDisciplinas() {

    listaDisciplinas.innerHTML = "";

    disciplinas.forEach(function(disciplina, index) {
        const item = document.createElement("div");

   item.classList.add("disciplina-card");

  const nome = document.createElement("h3");
     nome.textContent = disciplina.nome;

  const professor = document.createElement("p");
     professor.textContent = "Professor: " + disciplina.professor;

     item.appendChild(nome);
     item.appendChild(professor);

       const btnExcluir = document.createElement("button");

          btnExcluir.textContent = "Excluir";

          btnExcluir.classList.add("btn-excluir");
          btnExcluir.addEventListener("click", function() {
             
             disciplinas.splice(index, 1);

              localStorage.setItem("disciplinas", JSON.stringify(disciplinas));
               exibirDisciplinas();
});

                const btnEditar = document.createElement("button");

                    btnEditar.textContent = "Editar";

                     btnEditar.classList.add("btn-editar");

                     btnEditar.addEventListener("click", function() {

                               const novoNome = prompt("Nome da disciplina:", disciplina.nome);

                                 const novoProfessor = prompt("Nome do professor:", disciplina.professor);

                                           if (novoNome !== null && novoNome.trim() !== "" && novoProfessor !== null) {
                                        
                                            disciplina.nome = novoNome.trim();
                                            disciplina.professor = novoProfessor.trim();

                                           localStorage.setItem("disciplinas", JSON.stringify(disciplinas));

                                        
                                           exibirDisciplinas();
    }
});

                            item.appendChild(btnEditar);

           item.appendChild(btnExcluir);

     listaDisciplinas.appendChild(item);

    });
}

exibirDisciplinas();