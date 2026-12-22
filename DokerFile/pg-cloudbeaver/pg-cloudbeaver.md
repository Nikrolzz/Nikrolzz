## 1. Подготовка папки и файлов

Выполните в терминале WSL:
```shell
cd /mnt/d/Nikrolzz/DokerFile && mkdir -p pg-cloudbeaver && cd pg-cloudbeaver
```

![Создание](/DokerFile/img/Screenshot_77.png)
Создайте два Dockerfile (для базы PostgreSQL и для веб-клиента CloudBeaver):

```shell
cat << 'EOF' > Dockerfile.postgres
FROM postgres:16-alpine
ENV POSTGRES_USER=student
ENV POSTGRES_PASSWORD=studentpass
ENV POSTGRES_DB=labdb
EXPOSE 5432
EOF

cat << 'EOF' > Dockerfile.cloudbeaver
FROM dbeaver/cloudbeaver:latest
EXPOSE 8978
EOF
```

## 2. Создание сети, сборка и запуск

Создайте общую сеть и соберите оба образа:

```shell
docker network create pg-net && docker build -f Dockerfile.postgres -t custom-postgres . && docker build -f Dockerfile.cloudbeaver -t custom-cloudbeaver .
```

![Создание](/DokerFile/img/Screenshot_78.png)

Запустите оба контейнера в этой сети:

```shell
docker run -d --name db-postgres --network pg-net custom-postgres && docker run -d --name web-cloudbeaver --network pg-net -p 8978:8978 custom-cloudbeaver
```

![Создание](/DokerFile/img/Screenshot_79.png)

## 3. Проверка подключения в браузере

1. Откройте в браузере http://localhost:8978.

2. Пройдите короткую первоначальную настройку (Configuration):

	• Нажмите Next (Далее).

	• Задайте имя и пароль администратора (например, cbadmin и Admin12345), нажмите Next, затем Finish.

![Создание](/DokerFile/img/Screenshot_80.png)

3. Войдите под созданным администратором и создайте подключение к базе данных:

	• В верхнем меню нажмите Подключение (Connection) → Новое (New) → PostgreSQL (или значок вилки/розетки с плюсом слева вверху).

	• Заполните параметры:

		• Host: db-postgres
		• Port: 5432
		• Database: labdb
		• Username: student
		• Password: studentpass
	• Нажмите Тест (Test) (убедитесь, что соединение успешно), затем Создать (Create)

    ![Создание](/DokerFile/img/Screenshot_81.png)

    ![Создание](/DokerFile/img/Screenshot_82.png)
