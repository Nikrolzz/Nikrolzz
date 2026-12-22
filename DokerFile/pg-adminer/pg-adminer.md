Связка PostgreSQL + Adminer в Docker


## 1. Подготовка директории и файлов

```shell
cd /mnt/d/Nikrolzz/DokerFile && mkdir -p pg-adminer && cd pg-adminer
```

![Создание](/DokerFile/img/Screenshot_67.png)
## 2. Cоздайте оба Dockerfile в терминале:

```shell
cat << 'EOF' > Dockerfile.postgres
FROM postgres:16-alpine
ENV POSTGRES_USER=student
ENV POSTGRES_PASSWORD=studentpass
ENV POSTGRES_DB=labdb
EXPOSE 5432
EOF

cat << 'EOF' > Dockerfile.adminer
FROM adminer:latest
EXPOSE 8080
EOF
```
![Создание](/DokerFile/img/Screenshot_68.png)

## 3. Создайте общую сеть, соберите образы и запустите оба контейнера:

```shell
docker network create pg-net && docker build -f Dockerfile.postgres -t custom-postgres . && docker build -f Dockerfile.adminer -t custom-adminer . && docker run -d --name db-postgres --network pg-net custom-postgres && docker run -d --name web-adminer --network pg-net -p 8080:8080 custom-adminer
```

![Создание](/DokerFile/img/Screenshot_69.png)

## 4. Проверка работы в браузере

Открываем в браузере адрес http://localhost:8080 и выполняем вход со следующими параметрами:

• Движок (System): PostgreSQL

• Сервер (Server): db-postgres

• Имя пользователя (Username): student

• Пароль (Password): studentpass

• База данных (Database): labdb

![Создание](/DokerFile/img/Screenshot_70.png)