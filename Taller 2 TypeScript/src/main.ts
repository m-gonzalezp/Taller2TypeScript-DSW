import { dataSeries } from './dataSeries.js';
import { Serie } from './Serie.js';


const seriesTbody : HTMLElement = document.getElementById('series')!;
const seriesPbody : HTMLElement = document.getElementById('averageSeasons')!;


seriesPbody.innerHTML = `Seasons average: ${averageSeasons(dataSeries)}` 

function renderSeriesInTable(series: Serie[]): void {
    series.forEach(s => {
        let trElement = document.createElement("tr");
        trElement.innerHTML =   `<td>${s.numero}</td>
                                 <td><a href="#" class="serie-link" data-id="${s.numero}">${s.nombre}</a></td>
                                 <td>${s.plataforma}</td>
                                 <td>${s.temporadas}</td>`;
        trElement.addEventListener("click", () => renderInformationCard(s)); //para que al oprimir el nombre se llame a la funcion de la card y se muestre
        seriesTbody.appendChild(trElement);
        
    });

    
}
renderSeriesInTable(dataSeries);

function averageSeasons(series : Serie[]): number {

    let suma : number = 0;
    series.forEach((serie) => suma = suma + serie.temporadas);
    let average : number = suma/series.length;
    return Math.round(average);
}

averageSeasons(dataSeries);

function renderInformationCard(serie : Serie) : void {
    let container = document.getElementById('card-container')!;
    //para cada serie se cree el contenedor que tiene la informacion necesaria
    // el estilo de los containers son de bootstrap
    container.innerHTML = `<div class="card mb-3" style="width: 18rem;">
                                <img src="${serie.poster}" class="card-img-top" alt="${serie.nombre}">
                                <div class="card-body">
                                    <h5 class="card-title">${serie.nombre}</h5>
                                    <p class="card-text">${serie.resumen}</p>
                                    <a href="${serie.link}" target="_blank" class="card-link">${serie.link}</a>
                                </div>
                            </div>`;
}
