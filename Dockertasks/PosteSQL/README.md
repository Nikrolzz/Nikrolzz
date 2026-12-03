# 1. Подготовка

Очистка контейнеров 

```shell
docker ps -a
docker stop $(docker ps -q)
docker container prune
docker ps -a
```

![Очистка](/Dockertasks/img/Screenshot_13.png)

### 2. Получение образа с PostgreSQL, создание и запус контейнера

**Git-Bash/Linux/WSL 2.0/Mac**
```shell
docker run -d \
  --name my-postgres \
  -p 5432:5432 \
  -e POSTGRES_PASSWORD=mysecretpassword \
  postgres:alpine
```
Пароль очевиден: `mysecretpassword`

![Вход](/Dockertasks/img/Screenshot_61.png)

Подключиться:
```shell
docker exec -it my-postgres psql -U postgres
```
![Подключение](/Dockertasks/img/Screenshot_62.png)

- Выполнить несколько демонстрационных команд, например:

Получить список баз данных:
```sql
\l
```
![Команда](/Dockertasks/img/Screenshot_63.png)

Получить версию:
```sql
SELECT version();
```
![Версия](/Dockertasks/img/Screenshot_64.png)

выйти из БД
```sql
exit
```