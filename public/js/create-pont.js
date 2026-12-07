function populateUfs() {

    const ufSelect = document.querySelector('select[name=uf]')
    //Função fetch busca dados atravez de uma url

    fetch("https://servicodados.ibge.gov.br/api/v1/localidades/estados")

        .then(res => res.json()).then(states => {

            for (const state of states) {
                ufSelect.innerHTML += `<option value = "${state.id}">${state.nome}</option>`
            }

        })
}

populateUfs()

//retorna as cidades dos estados selecionados 
function getCities(event) {

    const citySelect = document.querySelector('select[name=city]')
    const stateInput = document.querySelector('input[name=state]')
    


    const ufValue = event.target.value//o value elemento selecionado

    const indexOfSelectedState = event.target.selectedIndex
    stateInput.value = event.target.options[indexOfSelectedState].text

    //url da cidades no ibge
    const url = `https://servicodados.ibge.gov.br/api/v1/localidades/estados/${ufValue}/municipios`

    citySelect.innerHTML = '<option value>Selecione um Cidade</option>'
    citySelect.disabled = true


    fetch(url).then(res => res.json()).then(cities => {

        for (const city of cities) {
            citySelect.innerHTML += `<option value = "${city.nome}">${city.nome}</option>`
        }
        
        citySelect.disabled = false
        
    })

}

document.querySelector("select[name=uf]")

.addEventListener("change", getCities)


//Itens de Coleta 
const itemsToCollect = document.querySelectorAll('.items-grid li')

for (const item of itemsToCollect) {
    item.addEventListener('click',handleSelectedItem)
}

const collectItems = document.querySelector('input[name="items"]')

let selectedItems = [] //ira receber os ids dos itens selecionados 


function handleSelectedItem(event){

    const itemLi = event.target
    
    itemLi.classList.toggle("selected")//adiciona a class caso ela nao exista, caso contrario remove
    
    const itemId = itemLi.dataset.id

    console.log(itemId);
    

    const alreadySelected = selectedItems.findIndex(item => { return item == itemId})

    if(alreadySelected>= 0){

        const filteredItems = selectedItems.filter(item => { 

            const itensIsDifferent =  item != itemId

            return itensIsDifferent

        })

        selectedItems = filteredItems

        console.log(selectedItems);
        

    }else {

        selectedItems.push(itemId)

    }
    
    collectItems.value = selectedItems
}
