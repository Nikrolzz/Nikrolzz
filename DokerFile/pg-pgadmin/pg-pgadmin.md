## 1. Подготовка папки и файлов

```shell
cd /mnt/d/Nikrolzz/DokerFile && mkdir -p pg-pgadmin && cd pg-pgadmin
```

![Создание](/DokerFile/img/Screenshot_71.png)

Создайте **Dockerfile.postgres** и **Dockerfile.pgadmin**:

```shell
cat << 'EOF' > Dockerfile.postgres
FROM postgres:16-alpine
ENV POSTGRES_USER=student
ENV POSTGRES_PASSWORD=studentpass
ENV POSTGRES_DB=labdb
EXPOSE 5432
EOF

cat << 'EOF' > Dockerfile.pgadmin
FROM dpage/pgadmin4:latest
ENV PGADMIN_DEFAULT_EMAIL=admin@admin.com
ENV PGADMIN_DEFAULT_PASSWORD=admin
EXPOSE 80
EOF
```

## 2.Создание сети, сборка и запуск

Создайте общую сеть и соберите оба образа:

```shell
docker network create pg-net && docker build -f Dockerfile.postgres -t custom-postgres . && docker build -f Dockerfile.pgadmin -t custom-pgadmin .
```

![Создание](/DokerFile/img/Screenshot_72.png)

Запустите оба контейнера в этой сети:

```shell
docker run -d --name db-postgres --network pg-net custom-postgres && docker run -d --name web-pgadmin --network pg-net -p 8081:80 custom-pgadmin
```

![Создание](/DokerFile/img/Screenshot_73.png)

## 3. Проверка подключения в браузере

1. Откройте в браузере http://localhost:8081 и войдите:

	• Email Address / Username: admin@admin.com

	• Password: admin

    ![Создание](/DokerFile/img/Screenshot_74.png)

2. Нажмите Add New Server (Добавить новый сервер) на главной странице:

	• Во вкладке General в поле Name введите: DockerPG

	• Переключитесь на вкладку Connection и заполните:

		• Host name/address: db-postgres

		• Port: 5432

		• Maintenance database: labdb

		• Username: student

		• Password: studentpass (можно поставить галочку Save password)


    ![Создание](/DokerFile/img/Screenshot_75.png)

    ![Создание](/DokerFile/img/Screenshot_76.png)
