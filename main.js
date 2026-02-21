const inputCep = document.querySelector("#cep");
const loadingSpan = document.querySelector("#loading");
const btn = document.querySelector("#btn");
const form = document.querySelector("#form");

const campos = {
   logradouro: document.querySelector("#logradouro"),
   bairro: document.querySelector("#bairro"),
   cidade: document.querySelector("#cidade"),
   estado: document.querySelector("#estado")
}


 btn.addEventListener("click", ()=>{
    update();
    let cep = inputCep.value.replace(/\D/g, '');
    
    if(cep.length === 8) {
      
     inputCep.style.border="2px solid #9147ff"
   loadingSpan.style.display = "block"
   
 fetch(`https://viacep.com.br/ws/${cep}/json/`
).then(response => response.json()).then(data =>{
   if(!data.erro){
 campos.logradouro.value = data.logradouro;
 campos.bairro.value = data.bairro;
 campos.cidade.value = data.localidade;
 campos.estado.value = data.uf
   }else{
      alert("Cep não encontrado.")
      limparFormulario();
   }
}).catch(error =>{
    console.error("Error na requisição:",error);
    alert("Erro ao buscar o cep",error)
    
    
}).finally(()=>{

   loadingSpan.style.display="none"

})
    }
 }) 
function limparFormulario(){
   Object.values(campos).forEach(campos=> 
      campos.value = "")
}

function update(){
  if(inputCep.value.trim() ===""){
     alert("Por favor, preencha esse campo")
     inputCep.style.border = "2px solid red"
  }
}

