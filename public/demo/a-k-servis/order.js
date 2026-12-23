globalThis.repairOrder = {
  vehicle: 'Volkswagen Polo',
  year: 2020,
  parts: [
    {
      id: 'fender',
      name: 'Переднее левое крыло',
      description: 'Вмятина над колёсной аркой и потёртости на краске.',
      marker: {
        x: 68,
        y: 30,
        outline: 'M 265 57 L 303 55 Q 327 55 344 65 L 332 73 Q 306 72 286 80 Z',
      },
      photo: {
        src: 'inspection.webp',
        position: '44% 48%',
        zoom: 1,
        alt: 'Условный пример вмятины над передней колёсной аркой',
      },
      work: [
        { name: 'Ремонт крыла', amount: 6500 },
        { name: 'Подготовка и окраска крыла', amount: 8000 },
      ],
      materials: [{ name: 'Грунт, краска и лак', amount: 3200 }],
    },
    {
      id: 'bumper',
      name: 'Передний бампер',
      description: 'Царапины на левом углу бампера.',
      marker: {
        x: 88,
        y: 47,
        outline: 'M 350 69 Q 380 78 380 105 Q 380 132 350 141 L 355 128 Q 366 105 355 82 Z',
      },
      photo: {
        src: 'inspection.webp',
        position: '57% 79%',
        zoom: 1.65,
        alt: 'Условный пример потёртостей на углу переднего бампера',
      },
      work: [
        { name: 'Снятие и установка бампера', amount: 2500 },
        { name: 'Подготовка и окраска бампера', amount: 7500 },
      ],
      materials: [{ name: 'Грунт для пластика, краска и лак', amount: 3000 }],
    },
  ],
  common: {
    id: 'common',
    name: 'Общие работы',
    description: 'Подготовка автомобиля перед началом ремонта.',
    work: [{ name: 'Мойка и укрытие кузова', amount: 1800 }],
    materials: [],
  },
};
