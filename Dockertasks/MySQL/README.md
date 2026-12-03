# 1. Подготовка

Очистка контейнеров 

```shell
docker ps -a
docker stop $(docker ps -q)
docker container prune
docker ps -a
```

![Очистка](/Dockertasks/img/Screenshot_13.png)

### 2. Получение образа, создание и запуск контейнера

1. Запуск **MySQL**

**Git-Bash/Linux/WSL 2.0/Mac**:
```shell
docker run -d \
  --name my-mysql \
  -p 3306:3306 \
  -e MYSQL_ROOT_PASSWORD=rootpassword \
  -e MYSQL_DATABASE=mydb \
  -e MYSQL_USER=user \
  -e MYSQL_PASSWORD=password \
  mysql:8
```
![Запуск](/Dockertasks/img/Screenshot_51.png)

2. Подключиться
```shell
docker exec -it my-mysql mysql -u root -p
```
> Пароль: rootpassword

![Подключение](/Dockertasks/img/Screenshot_52.png)


### 3. Выполнить несколько команд в базе дыннх **SQL** для проверки

Получить список баз данных:
```sql
sql
```
Получить версию:
```sql
SELECT version();
```
выйти из БД
```sql
exit
```

![Подключение](/Dockertasks/img/Screenshot_53.png)
