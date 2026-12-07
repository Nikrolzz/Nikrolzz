# 1 Подготовка
Очистка контейнеров 

```shell
docker ps -a
docker stop $(docker ps -q)
docker container prune
docker ps -a
```

![Очистка](/Dockertasks/img/Screenshot_13.png)

### 2. Получение образа, создание и запуск контейнера **Redis**

```shell
docker run -d --name my-redis -p 6379:6379 redis:alpine
```

![Подготовка](/Dockertasks/img/Screenshot_67.png)

Подключиться к **Redis CLI**:
```shell
docker exec -it my-redis redis-cli
```

![Подключение](/Dockertasks/img/Screenshot_68.png)
