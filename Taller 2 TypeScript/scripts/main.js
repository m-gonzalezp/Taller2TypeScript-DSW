import { dataSeries } from './dataSeries.js';
import { Serie } from './Serie.js';
var seriesTbody = document.getElementById('series');
var seriesPbody = document.getElementById('averageSeasons');
var cardContainer = document.getElementById("card-container");
seriesPbody.innerHTML = "Seasons average: ".concat(averageSeasons(dataSeries));
function renderSeriesInTable(series) {
    series.forEach(function (s) {
        var trElement = document.createElement("tr");
        trElement.innerHTML = "<td>".concat(s.numero, "</td>\n                                 <td><a href=\"#\" class=\"serie-link\" data-id=\"").concat(s.numero, "\">").concat(s.nombre, "</a></td>\n                                 <td>").concat(s.plataforma, "</td>\n                                 <td>").concat(s.temporadas, "</td>");
        trElement.addEventListener("click", function () { return renderInformationCard(s); });
        seriesTbody.appendChild(trElement);
    });
}
renderSeriesInTable(dataSeries);
function averageSeasons(series) {
    var suma = 0;
    series.forEach(function (serie) { return suma = suma + serie.temporadas; });
    var average = suma / series.length;
    return Math.round(average);
}
averageSeasons(dataSeries);
function renderInformationCard(serie) {
    var container = document.getElementById('card-container');
    container.innerHTML = "<div class=\"card mb-3\" style=\"width: 18rem;\">\n                                <img src=\"".concat(serie.poster, "\" class=\"card-img-top\" alt=\"").concat(serie.nombre, "\">\n                                <div class=\"card-body\">\n                                    <h5 class=\"card-title\">").concat(serie.nombre, "</h5>\n                                    <p class=\"card-text\">").concat(serie.resumen, "</p>\n                                    <a href=\"").concat(serie.link, "\" target=\"_blank\" class=\"card-link\">").concat(serie.link, "</a>\n                                </div>\n                            </div>");
}
//# sourceMappingURL=main.js.map