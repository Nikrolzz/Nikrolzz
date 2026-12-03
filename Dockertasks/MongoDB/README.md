# 1. Подготовка

Очистка контейнеров 

```shell
docker ps -a
docker stop $(docker ps -q)
docker container prune
docker ps -a
```

![Очистка](/Dockertasks/img/Screenshot_13.png)

### 2. Получение и запуск MongoDB

**Git-Bash/Linux/WSL 2.0/Mac**:
```shell
docker run -d \
  --name my-mongo \
  -p 27017:27017 \
  mongo:latest
```
![Cоздание](/Dockertasks/img/Screenshot_41.png)
Подключиться через shell:
```shell
docker exec -it my-mongo mongosh
```

![Подключение](/Dockertasks/img/Screenshot_42.png)


### 3. Выполнить несколько команд в базе данных MongoDB

Посмотреть текущие базы данных:
```shell
show dbs
```
![Просмотр](/Dockertasks/img/Screenshot_43.png)

Создать/переключиться на базу:
```shell
use myapp
```
![Создать](/Dockertasks/img/Screenshot_44.png)

Создать коллекцию и вставить документ:
```shell
db.users.insertOne({ name: "Иван", age: 30, city: "Москва" })
```
![Создание](/Dockertasks/img/Screenshot_45.png)

Найти документы:
```shell
db.users.find()
```
![Поиск](/Dockertasks/img/Screenshot_46.png)

Найти с фильтром:
```shell
db.users.find({ age: { $gt: 25 } })
```
![Поиск](/Dockertasks/img/Screenshot_47.png)

Обновить документ
```shell
db.users.updateOne({ name: "Иван" }, { $set: { age: 31 } })
```
![Обновить](/Dockertasks/img/Screenshot_48.png)

Удалить документ
```shell
db.users.deleteOne({ name: "Иван" })
```
![Удалить](/Dockertasks/img/Screenshot_49.png)

Посмотреть коллекции
```shell
show collections
```
Выйти
```shell
exit
```

![Выход](/Dockertasks/img/Screenshot_50.png)