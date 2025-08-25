
let valorDomicilio = document.querySelector('.valor-domi');
let valorDescuento = document.querySelector('.valor-descuento');
let valorSubTotal = document.querySelector('.sub-total');
let valorTotal = document.querySelector('.valor-total');
let divListaPro = document.querySelector('.lista');
let tipoPago = document.querySelectorAll('input[name="radio"]');
let totalBase = 0;
let radioPago = 0;
let p = 0;
let btnPagarOrder = document.getElementById('btnPagarOrder');
const form = document.getElementById("checkoutForm");

document.addEventListener('DOMContentLoaded', () => {
    ponerDatos();
});

function ponerDatos() {
    let proResumen = JSON.parse(localStorage.getItem('pro-resumen') || '{}');
    if (proResumen && proResumen.productos) {
        divListaPro.innerHTML = ""; // Limpiar antes de agregar
        proResumen.productos.forEach((dato) => {
            let div = document.createElement('div');
            div.innerHTML = `
                <div class="d-flex justify-content-between align-items-center mb-24">
                    <p class="lead color-black">${dato.nombre}</p>
                    <p class="lead">$<span>${dato.precio * (dato.cantidad || 1)}</span></p>
                </div>
            `;
            divListaPro.appendChild(div);
        });

        valorSubTotal.textContent = proResumen.subtotal || 0;
        valorDescuento.textContent = proResumen.descuento || 0;
        valorDomicilio.textContent = proResumen.domicilio || 0;
        valorTotal.textContent = proResumen.totalPagar || 0;

        // Limpiar y convertir a número
        totalBase = parseFloat(String(proResumen.totalPagar).replace(/[^0-9.-]+/g, "")) || 0;
    }
}

tipoPago.forEach(radio => {
    radio.addEventListener("change", (e) => {
        radioPago = e.target.value;
        p = tipoP(radioPago, totalBase);
        valorTotal.textContent = p.toFixed(2); // 2 decimales
    });
});

function tipoP(valor, valorTotal) {
    valorTotal = Number(valorTotal) || 0;
    switch (valor) {
        case '1':
            return valorTotal + (valorTotal * 0.05);
        case '2':
            return valorTotal + (valorTotal * 0.1);
        case '3':
            return valorTotal;
        default:
            return valorTotal;
    }
}

btnPagarOrder.addEventListener('click', (e) => {
    e.preventDefault();

    // Validar formulario primero
    if (!form.checkValidity()) {
        form.reportValidity();
        let msg = document.getElementById('mensaje-error');
        if (!msg) {
            msg = document.createElement('div');
            msg.id = 'mensaje-error';
            msg.style.color = 'red';
            msg.style.marginTop = '10px';
            msg.textContent = 'Por favor completa todos los campos obligatorios.';
            form.parentNode.insertBefore(msg, form.nextSibling);
        }
        return;
    } else {
        let msg = document.getElementById('mensaje-error');
        if (msg) msg.remove();
    }

    let proResumen = JSON.parse(localStorage.getItem('pro-resumen') || '{}');
    if (proResumen) {
        let radioPagoValue = parseInt(document.querySelector('input[name="radio"]:checked')?.value);
        switch (radioPagoValue) {
            case 1:
                proResumen.tipoPago = "Contra entrega + 5%";
                break;
            case 2:
                proResumen.tipoPago = "PSE + 10%";
                break;
            case 3:
                proResumen.tipoPago = "Transferencia";
                break;
            default:
                proResumen.tipoPago = "No seleccionado";
        }

        proResumen.totalPagar = valorTotal.textContent;
        proResumen.nombres = document.querySelector('[name="f-name"]').value;
        proResumen.apellidos = document.querySelector('[name="l-name"]').value;
        proResumen.email = document.querySelector('[name="email"]').value;
        proResumen.telefono = document.querySelector('[name="phone"]').value;
        proResumen.direccion = document.querySelector('[name="address"]').value;
        proResumen.direccion2 = document.querySelector('[name="address2"]').value || '';
        proResumen.informacionAdicional = document.querySelector('[name="noe"]').value || '';

        localStorage.setItem('ordenPagada', JSON.stringify(proResumen));
        location.href = 'thankyou.html';
    }
});
