# Бэкенд системы заказа еды

Проект представляет собой бэкенд-приложение для системы заказа еды, предоставляющее RESTful API для аутентификации пользователей, управления ресторанами и едой, обработки заказов и управления профилями пользователей.

## Основная функциональность

*   **Аутентификация и авторизация пользователей:** Пользователи могут входить в систему, используя одноразовый пароль (OTP), отправленный на их электронную почту, или с помощью пароля. Новые пользователи могут быть зарегистрированы. Для аутентификации используются токены доступа и обновления.
*   **Управление ресторанами и едой:** Пользователи могут просматривать список всех доступных ресторанов и блюда, предлагаемые каждым рестораном.
*   **Управление заказами:** Аутентифицированные пользователи могут создавать новые заказы, указывая блюда и их количество. Пользователи также могут просматривать историю своих заказов.
*   **Управление профилем пользователя:** Пользователи могут просматривать и обновлять информацию своего профиля, в частности свой адрес.
*   **Обновление токенов:** Позволяет пользователям обновлять свои токены аутентификации без повторного входа в систему.

## Структура проекта

Проект имеет модульную структуру:

*   `app.js`: Основная точка входа в приложение.
*   `config/`: Содержит конфигурацию приложения (например, `config.json`).
*   `db.sqlite`: Файл базы данных SQLite.
*   `middleware/`: Содержит функции промежуточного ПО, такие как `authMiddleware.js` для аутентификации.
*   `migrations/`: Файлы миграции базы данных для создания и изменения таблиц (например, `users`, `restaurants`, `food`, `orders`, `order-items`).
*   `models/`: Определяет модели Sequelize для сущностей базы данных (например, `food.js`, `users.js`, `orders.js`, `restaurants.js`, `orderitems.js`).
*   `public/`: Хранит статические ресурсы, такие как изображения.
*   `routes/`: Содержит определения API эндпоинтов, разделенные по областям (например, `login.js`, `orders.js`, `profile.js`, `refresh.js`, `restaurants.js`).
*   `seeders/`: Содержит файлы для заполнения базы данных начальными данными.
*   `services/`: Предоставляет вспомогательные функции, такие как `jwt.js` для обработки JWT токенов и `otp.js` для генерации и отправки OTP.

## Используемые инструменты

*   **Express.js**: Веб-фреймворк для Node.js.
*   **Sequelize**: ORM для Node.js, используемый для взаимодействия с базой данных.
*   **SQLite**: Легковесная файловая база данных.
*   **JSON Web Tokens (JWT)**: Для аутентификации и авторизации пользователей.
*   **One-Time Password (OTP)**: Для аутентификации пользователей.

## Как запустить

Для запуска проекта выполните следующие шаги:

1.  **Установка зависимостей:**
    ```bash
    npm install
    ```

2.  **Миграции базы данных:**
    ```bash
    npx sequelize db:migrate
    ```

3.  **Заполнение базы данных начальными данными (сидеры):**
    ```bash
    npx sequelize db:seed:all
    ```

4.  **Запуск приложения:**
    ```bash
    node app.js
    ```

## API Эндпоинты

### Аутентификация

*   `POST /login`
    *   Обрабатывает аутентификацию пользователя с помощью OTP или пароля. Создает нового пользователя, если не найден, и отправляет OTP. Возвращает токены доступа и обновления.

    **Request Body:**

    The request body can have three different structures based on the authentication method:

    1.  **Login with OTP:**
        ```json
        {
          "name": "user@example.com",
          "otp_code": "123456"
        }
        ```
    2.  **Login with Password:**
        ```json
        {
          "name": "username",
          "password": "userpassword"
        }
        ```
    3.  **Request OTP (for new user or existing user without password login):**
        ```json
        {
          "name": "user@example.com"
        }
        ```

    **Response Body:**

    The response body also varies:

    1.  **Successful OTP Request:**
        ```json
        {
          "message": "OTP sended"
        }
        ```
    2.  **Successful Authorization (with OTP or Password):**
        ```json
        {
          "message": "Authorization successful",
          "tokens": {
            "accessToken": "your_access_token",
            "refreshToken": "your_refresh_token"
          }
        }
        ```
    3.  **Invalid OTP or Email:**
        ```json
        {
          "error": "Invalid OTP or email"
        }
        ```
    4.  **Invalid Login or Password:**
        ```json
        {
          "error": "Invalid login or password"
        }
        ```

### Заказы

*   `POST /orders`
    *   Создает новый заказ для аутентифицированного пользователя.

    **Request Body:**

    ```json
    {
      "order_items": [
        {
          "food_id": 1,
          "quantity": 2
        },
        {
          "food_id": 3,
          "quantity": 1
        }
      ]
    }
    ```

    **Response Body:**

    *   **Success (201 Created):**
        ```json
        {
          "message": "Order created"
        }
        ```
    *   **Unauthorized (401 Unauthorized):**
        ```json
        {
          "error": "Unauthorized request"
        }
        ```
    *   **User Not Found (404 Not Found):**
        ```json
        {
          "error": "User not found"
        }
        ```
    *   **Server Error (500 Internal Server Error):**
        ```json
        {
          "error": "Server error"
        }
        ```
*   `GET /orders/:id`
    *   Получает все заказы для конкретного пользователя, включая подробную информацию о блюдах.

    **Request Body:** (None)

    **Response Body:**

    *   **Success (200 OK):**
        ```json
        {
          "orders": [
            {
              "order": {
                "id": 1,
                "user_id": 1,
                "restaurant_id": 101,
                "total_price": 25.50,
                "status": "создан",
                "createdAt": "2023-10-27T10:00:00.000Z",
                "updatedAt": "2023-10-27T10:00:00.000Z",
                "items": [
                  {
                    "id": 1,
                    "order_id": 1,
                    "food_id": 1,
                    "quantity": 2,
                    "createdAt": "2023-10-27T10:00:00.000Z",
                    "updatedAt": "2023-10-27T10:00:00.000Z",
                    "food_name": "Pizza",
                    "food_price": 10.00
                  },
                  {
                    "id": 2,
                    "order_id": 1,
                    "food_id": 3,
                    "quantity": 1,
                    "createdAt": "2023-10-27T10:00:00.000Z",
                    "updatedAt": "2023-10-27T10:00:00.000Z",
                    "food_name": "Coke",
                    "food_price": 5.50
                  }
                ]
              }
            }
          ]
        }
        ```
    *   **Access Denied (403 Forbidden):**
        ```json
        {
          "message": "Access denied"
        }
        ```
    *   **User Not Found (404 Not Found):**
        ```json
        {
          "message": "User not found"
        }
        ```
    *   **Server Error (500 Internal Server Error):**
        ```json
        {
          "message": "Server error"
        }
        ```

### Профиль пользователя

*   `GET /profile/:id`
    *   Получает информацию профиля для конкретного пользователя.

    **Request Body:** (None)

    **Response Body:**

    *   **Success (200 OK):**
        ```json
        {
          "id": 1,
          "name": "user@example.com",
          "address": "123 Main St",
          "createdAt": "2023-10-27T10:00:00.000Z",
          "updatedAt": "2023-10-27T10:00:00.000Z"
        }
        ```
    *   **Access Denied (403 Forbidden):**
        ```json
        {
          "message": "Access denied"
        }
        ```
    *   **User Not Found (404 Not Found):**
        ```json
        {
          "message": "User not found"
        }
        ```
    *   **Server Error (500 Internal Server Error):**
        ```json
        {
          "message": "Server error"
        }
        ```
*   `PUT /profile`
    *   Обновляет адрес для аутентифицированного пользователя.

    **Request Body:**

    ```json
    {
      "address": "New Address, City, Country"
    }
    ```

    **Response Body:**

    *   **Success (200 OK):**
        ```json
        {
          "message": "Адрес обновлён",
          "user": {
            "id": 1,
            "name": "user@example.com",
            "address": "New Address, City, Country",
            "createdAt": "2023-10-27T10:00:00.000Z",
            "updatedAt": "2023-10-27T10:00:00.000Z"
          }
        }
        ```
    *   **Unauthorized (401 Unauthorized):**
        ```json
        {
          "error": "Unauthorized reques"
        }
        ```
    *   **User Not Found (404 Not Found):**
        ```json
        {
          "error": "User not found"
        }
        ```
    *   **Server Error (500 Internal Server Error):**
        ```json
        {
          "error": "Server error"
        }
        ```

### Обновление токенов

*   `POST /refresh`
    *   Обновляет токены доступа, используя предоставленный токен обновления.

    **Request Body:**

    ```json
    {
      "refresh_token": "your_refresh_token_here"
    }
    ```

    **Response Body:**

    *   **Success (200 OK):**
        ```json
        {
          "message": "Токены обновлены",
          "tokens": {
            "accessToken": "new_access_token",
            "refreshToken": "new_refresh_token"
          }
        }
        ```
    *   **Bad Request (400 Bad Request):**
        ```json
        {
          "error": "Нет refresh_token"
        }
        ```
    *   **Forbidden (403 Forbidden):**
        ```json
        {
          "error": "Недействительный refresh токен"
        }
        ```
        or
        ```json
        {
          "error": "Ошибка верификации токена"
        }
        ```

### Рестораны

*   `GET /restaurants`
    *   Получает список всех ресторанов.

    **Request Body:** (None)

    **Response Body:**

    *   **Success (200 OK):**
        ```json
        [
          {
            "id": 1,
            "name": "Restaurant A",
            "address": "123 Food St",
            "createdAt": "2023-10-27T10:00:00.000Z",
            "updatedAt": "2023-10-27T10:00:00.000Z"
          },
          {
            "id": 2,
            "name": "Restaurant B",
            "address": "456 Eat Blvd",
            "createdAt": "2023-10-27T10:00:00.000Z",
            "updatedAt": "2023-10-27T10:00:00.000Z"
          }
        ]
        ```
*   `GET /restaurants/:id`
    *   Получает конкретный ресторан по ID, включая его блюда.

    **Request Body:** (None)

    **Response Body:**

    *   **Success (200 OK):**
        ```json
        [
          {
            "id": 1,
            "name": "Pizza",
            "description": "Delicious pepperoni pizza",
            "price": 12.99,
            "restaurant_id": 1,
            "createdAt": "2023-10-27T10:00:00.000Z",
            "updatedAt": "2023-10-27T10:00:00.000Z"
          },
          {
            "id": 2,
            "name": "Burger",
            "description": "Classic beef burger",
            "price": 8.50,
            "restaurant_id": 1,
            "createdAt": "2023-10-27T10:00:00.000Z",
            "updatedAt": "2023-10-27T10:00:00.000Z"
          }
        ]
        ```
    *   **Restaurant Not Found (404 Not Found):**
        ```json
        {
          "error": "Restaurant not found"
        }
        ```
    *   **Server Error (500 Internal Server Error):**
        ```json
        {
          "error": "Error message"
        }
        ```
