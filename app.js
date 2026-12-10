document.addEventListener('DOMContentLoaded', () => {
  const tabButtons = document.querySelectorAll('.tab-btn');
  const guideTitle = document.getElementById('edu-guide-title');
  const guideDesc = document.getElementById('edu-guide-desc');
  const wasteList = document.getElementById('edu-waste-list');
  const guideImg = document.getElementById('edu-img');

  const tabsData = {
    consejos: {
      title: '¿Cómo separar tus residuos?',
      desc: 'Deposita cada tipo de residuo en su contenedor correspondiente:',
      img: 'https://images.unsplash.com/photo-1532996122724-e3c354a0b15b?auto=format&fit=crop&w=800&q=80',
      alt: 'Separemos nuestros residuos sólidos correctamente para generar una economía circular',
      items: [
        { dot: 'waste-dot--organic', label: 'Orgánicos:', text: 'restos de comida y poda.' },
        { dot: 'waste-dot--recyclable', label: 'Reciclables:', text: 'plástico, papel, vidrio y metal.' },
        { dot: 'waste-dot--nonrecyclable', label: 'No aprovechables:', text: 'pañales, toallas, entre otros.' }
      ]
    },
    separacion: {
      title: 'Clasificación en el hogar',
      desc: 'Organiza tus tachos diferenciados por color antes de sacar las bolsas:',
      img: 'https://images.unsplash.com/photo-1611284446314-60a58ac0deb9?auto=format&fit=crop&w=800&q=80',
      alt: 'Contenedores diferenciados por color para separación de residuos en casa',
      items: [
        { dot: 'waste-dot--organic', label: 'Contenedor verde:', text: 'cáscaras de frutas, verduras y restos de jardín.' },
        { dot: 'waste-dot--recyclable', label: 'Contenedor azul:', text: 'botellas limpias, cartón seco y latas.' },
        { dot: 'waste-dot--nonrecyclable', label: 'Contenedor gris:', text: 'servilletas usadas, envolturas y residuos sanitarios.' }
      ]
    },
    reciclaje: {
      title: 'Prepara tus materiales reciclables',
      desc: 'Aplica estos pasos simples para facilitar el aprovechamiento:',
      img: 'https://images.unsplash.com/photo-1532996122724-e3c354a0b15b?auto=format&fit=crop&w=800&q=80',
      alt: 'Materiales reciclables limpios y compactados listos para recolección',
      items: [
        { dot: 'waste-dot--recyclable', label: 'Enjuaga y seca:', text: 'envases plásticos, frascos de vidrio y latas.' },
        { dot: 'waste-dot--organic', label: 'Compacta:', text: 'aplana cajas de cartón y botellas para ahorrar espacio.' },
        { dot: 'waste-dot--nonrecyclable', label: 'Evita contaminar:', text: 'no mezcles papel limpio con restos húmedos o grasa.' }
      ]
    },
    cuidado: {
      title: 'Hábitos para un barrio más limpio',
      desc: 'Pequeñas acciones diarias que protegen tu entorno y facilitan la recolección:',
      img: 'https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&w=800&q=80',
      alt: 'Cuidado ambiental y participación ciudadana en el barrio',
      items: [
        { dot: 'waste-dot--organic', label: 'Respeta el horario:', text: 'saca tus bolsas minutos antes del paso del camión.' },
        { dot: 'waste-dot--recyclable', label: 'Reutiliza:', text: 'prioriza bolsas de tela y envases retornables.' },
        { dot: 'waste-dot--nonrecyclable', label: 'Cierra bien las bolsas:', text: 'evita derrames y malos olores en la vía pública.' }
      ]
    }
  };

  const renderTab = (tabKey) => {
    const data = tabsData[tabKey];
    if (!data) return;

    guideTitle.textContent = data.title;
    guideDesc.textContent = data.desc;
    guideImg.src = data.img;
    guideImg.alt = data.alt;

    wasteList.innerHTML = data.items
      .map(
        (item) => `
          <p class="waste-item">
            <span class="waste-dot ${item.dot}" aria-hidden="true"></span>
            <span><strong>${item.label}</strong> ${item.text}</span>
          </p>
        `
      )
      .join('');
  };

  tabButtons.forEach((button) => {
    button.addEventListener('click', () => {
      tabButtons.forEach((btn) => {
        btn.classList.remove('active');
        btn.setAttribute('aria-selected', 'false');
      });

      button.classList.add('active');
      button.setAttribute('aria-selected', 'true');
      renderTab(button.dataset.tab);
    });
  });
});