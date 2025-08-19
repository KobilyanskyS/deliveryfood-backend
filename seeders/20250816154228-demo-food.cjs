"use strict";

module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.bulkInsert(
      "Food",
      [
        // Ресторан 1 — Пицца плюс
        {
          restaurant_id: 1,
          name: "Пицца с овощами и салями",
          composition: "Салями, шампиньоны, помидоры, базилик",
          price: 250,
          img_src: "7.jpg",
          createdAt: new Date(),
          updatedAt: new Date(),
        },
        {
          restaurant_id: 1,
          name: "Маргарита",
          composition: "Моцарелла, помидоры черри, базилик, прянности",
          price: 395,
          img_src: "8.jpg",
          createdAt: new Date(),
          updatedAt: new Date(),
        },
        {
          restaurant_id: 1,
          name: "Пицца",
          composition: "Помидоры черри, оливки, моцарела, базилик, соус",
          price: 250,
          img_src: "9.jpg",
          createdAt: new Date(),
          updatedAt: new Date(),
        },
        {
          restaurant_id: 1,
          name: "Пицца",
          composition: "Шампиньоны, оливки, бекон, базилик, моцарелла, салями",
          price: 250,
          img_src: "10.jpg",
          createdAt: new Date(),
          updatedAt: new Date(),
        },
        {
          restaurant_id: 1,
          name: "Пицца мясная",
          composition: "Салями, ветчина, колбаски, зеленый перец, оливки",
          price: 250,
          img_src: "11.jpg",
          createdAt: new Date(),
          updatedAt: new Date(),
        },
        {
          restaurant_id: 1,
          name: "Пицца",
          composition: "Увеличенная порция сыра, колбаски, лук, красный перец",
          price: 250,
          img_src: "12.jpg",
          createdAt: new Date(),
          updatedAt: new Date(),
        },

        // Ресторан 2 — Тануки
        {
          restaurant_id: 2,
          name: "Ролл угорь стандарт",
          composition: "Рис, угорь, соус унаги, кунжут, водоросли нори",
          price: 250,
          img_src: "1.jpg",
          createdAt: new Date(),
          updatedAt: new Date(),
        },
        {
          restaurant_id: 2,
          name: "Калифорния лосось стандарт",
          composition:
            "Рис, лосось, авокадо, огурец, майонез, икра масаго, водоросли",
          price: 395,
          img_src: "2.jpg",
          createdAt: new Date(),
          updatedAt: new Date(),
        },
        {
          restaurant_id: 2,
          name: "Окинава стандарт",
          composition:
            "Рис, креветка отварная, сыр сливочный, лосось, огурец свежий",
          price: 250,
          img_src: "3.jpg",
          createdAt: new Date(),
          updatedAt: new Date(),
        },
        {
          restaurant_id: 2,
          name: "Цезарь маки хl",
          composition:
            "Рис, куриная грудка копченая, икра масаго, томат, айсберг, соус цезарь",
          price: 250,
          img_src: "4.jpg",
          createdAt: new Date(),
          updatedAt: new Date(),
        },
        {
          restaurant_id: 2,
          name: "Ясай маки стандарт 185 г",
          composition:
            "Рис, помидор свежий, перец болгарский, авокадо, огурец, айсберг",
          price: 250,
          img_src: "5.jpg",
          createdAt: new Date(),
          updatedAt: new Date(),
        },
        {
          restaurant_id: 2,
          name: "Ролл с креветкой стандарт",
          composition:
            "Рис, водоросли нори, креветки отварные, сыр сливочный, огурцы",
          price: 250,
          img_src: "6.jpg",
          createdAt: new Date(),
          updatedAt: new Date(),
        },

        // Ресторан 3 — Food Band (Пицца)
        {
          restaurant_id: 3,
          name: "Пицца Деревенская",
          composition: "Картофель, бекон, лук, сыр моцарелла, соус",
          price: 420,
          img_src: "foodband1.jpg",
          createdAt: new Date(),
          updatedAt: new Date(),
        },
        {
          restaurant_id: 3,
          name: "Пицца Четыре сыра",
          composition: "Моцарелла, горгонзола, пармезан, чеддер, соус альфредо",
          price: 480,
          img_src: "foodband2.jpg",
          createdAt: new Date(),
          updatedAt: new Date(),
        },
        {
          restaurant_id: 3,
          name: "Пицца Гавайская",
          composition: "Ветчина, ананасы, сыр моцарелла, томатный соус",
          price: 380,
          img_src: "foodband3.jpg",
          createdAt: new Date(),
          updatedAt: new Date(),
        },
        {
          restaurant_id: 3,
          name: "Пицца Пепперони",
          composition: "Пепперони, сыр моцарелла, томатный соус, орегано",
          price: 450,
          img_src: "foodband4.jpg",
          createdAt: new Date(),
          updatedAt: new Date(),
        },
        {
          restaurant_id: 3,
          name: "Пицца Вегетарианская",
          composition: "Перец, помидоры, маслины, лук, грибы, моцарелла",
          price: 400,
          img_src: "foodband5.jpg",
          createdAt: new Date(),
          updatedAt: new Date(),
        },
        {
          restaurant_id: 3,
          name: "Пицца Барбекю",
          composition: "Курица, бекон, лук, соус барбекю, моцарелла",
          price: 470,
          img_src: "foodband6.jpg",
          createdAt: new Date(),
          updatedAt: new Date(),
        },

        // Ресторан 4 — Жадина-пицца (Пицца)
        {
          restaurant_id: 4,
          name: "Пицца Мясной пир",
          composition: "Ветчина, пепперони, бекон, курица, говядина, моцарелла",
          price: 550,
          img_src: "greedypizza1.jpg",
          createdAt: new Date(),
          updatedAt: new Date(),
        },
        {
          restaurant_id: 4,
          name: "Пицца Маргарита",
          composition: "Моцарелла, помидоры, базилик, оливковое масло",
          price: 320,
          img_src: "greedypizza2.jpg",
          createdAt: new Date(),
          updatedAt: new Date(),
        },
        {
          restaurant_id: 4,
          name: "Пицца Грибная",
          composition:
            "Шампиньоны, вешенки, белые грибы, моцарелла, сливочный соус",
          price: 430,
          img_src: "greedypizza3.jpg",
          createdAt: new Date(),
          updatedAt: new Date(),
        },
        {
          restaurant_id: 4,
          name: "Пицца Охотничья",
          composition:
            "Охотничьи колбаски, маринованные огурчики, лук, моцарелла",
          price: 490,
          img_src: "greedypizza4.jpg",
          createdAt: new Date(),
          updatedAt: new Date(),
        },
        {
          restaurant_id: 4,
          name: "Пицца Средиземноморская",
          composition: "Маслины, артишоки, вяленые томаты, моцарелла, руккола",
          price: 520,
          img_src: "greedypizza5.jpg",
          createdAt: new Date(),
          updatedAt: new Date(),
        },
        {
          restaurant_id: 4,
          name: "Пицца Карбонара",
          composition: "Бекон, сливки, пармезан, яичный желток, моцарелла",
          price: 480,
          img_src: "greedypizza6.jpg",
          createdAt: new Date(),
          updatedAt: new Date(),
        },

        // Ресторан 5 — Точка еды (Русская кухня)
        {
          restaurant_id: 5,
          name: "Борщ с пампушками",
          composition:
            "Свекла, капуста, картофель, мясо, сметана, чесночные пампушки",
          price: 280,
          img_src: "foodpoint1.jpg",
          createdAt: new Date(),
          updatedAt: new Date(),
        },
        {
          restaurant_id: 5,
          name: "Пельмени сибирские",
          composition: "Тесто, говядина, свинина, лук, специи, сметана",
          price: 320,
          img_src: "foodpoint2.jpg",
          createdAt: new Date(),
          updatedAt: new Date(),
        },
        {
          restaurant_id: 5,
          name: "Блины с красной икрой",
          composition: "Тонкие блины, красная икра, сливочное масло",
          price: 450,
          img_src: "foodpoint3.jpg",
          createdAt: new Date(),
          updatedAt: new Date(),
        },
        {
          restaurant_id: 5,
          name: "Гречневая каша с грибами",
          composition: "Гречка, белые грибы, лук, морковь, сметана",
          price: 240,
          img_src: "foodpoint4.jpg",
          createdAt: new Date(),
          updatedAt: new Date(),
        },
        {
          restaurant_id: 5,
          name: "Куриные котлеты по-киевски",
          composition:
            "Куриное филе, сливочное масло, зелень, панировочные сухари",
          price: 380,
          img_src: "foodpoint5.jpg",
          createdAt: new Date(),
          updatedAt: new Date(),
        },
        {
          restaurant_id: 5,
          name: "Оливье классический",
          composition:
            "Картофель, морковь, колбаса, яйца, огурцы, горошек, майонез",
          price: 210,
          img_src: "foodpoint6.jpg",
          createdAt: new Date(),
          updatedAt: new Date(),
        },

        // Ресторан 6 — PizzaBurger (Пицца)
        {
          restaurant_id: 6,
          name: "Пицца Бургер",
          composition:
            "Говяжья котлета, бекон, сыр чеддер, помидоры, соус бургер",
          price: 520,
          img_src: "pizzaburger1.jpg",
          createdAt: new Date(),
          updatedAt: new Date(),
        },
        {
          restaurant_id: 6,
          name: "Пицца Чикен Бургер",
          composition: "Куриная котлета, салат айсберг, помидоры, соус цезарь",
          price: 480,
          img_src: "pizzaburger2.jpg",
          createdAt: new Date(),
          updatedAt: new Date(),
        },
        {
          restaurant_id: 6,
          name: "Пицца Дабл Чиз",
          composition:
            "Двойной сыр, моцарелла, чеддер, пармезан, сливочный соус",
          price: 460,
          img_src: "pizzaburger3.jpg",
          createdAt: new Date(),
          updatedAt: new Date(),
        },
        {
          restaurant_id: 6,
          name: "Пицца Мексиканская",
          composition:
            "Острая говядина, перец халапеньо, кукуруза, томатный соус",
          price: 490,
          img_src: "pizzaburger4.jpg",
          createdAt: new Date(),
          updatedAt: new Date(),
        },
        {
          restaurant_id: 6,
          name: "Пицца Карри",
          composition: "Курица, соус карри, ананасы, моцарелла, кинза",
          price: 440,
          img_src: "pizzaburger5.jpg",
          createdAt: new Date(),
          updatedAt: new Date(),
        },
        {
          restaurant_id: 6,
          name: "Пицца Трюфельная",
          composition: "Грибы, трюфельное масло, пармезан, моцарелла, сливки",
          price: 580,
          img_src: "pizzaburger6.jpg",
          createdAt: new Date(),
          updatedAt: new Date(),
        },
      ],
      {}
    );
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.bulkDelete("Food", null, {});
  },
};
