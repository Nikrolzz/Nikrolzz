# 1 Подготовка
Очистка контейнеров 

```shell
docker ps -a
docker stop $(docker ps -q)
docker container prune
docker ps -a
```

![Очистка](/Dockertasks/img/Screenshot_13.png)

### 2. Получение образа, создание и запуск контейнера Speedtest

```shell
docker run -d -p 158:80 --name speedtest-server adolfintel/speedtest
```

![Подготовка](/Dockertasks/img/Screenshot_78.png)

[Открыть в браузере http://localhost:158/](http://localhost:158/)


![Подготовка](/Dockertasks/img/Screenshot_79.png)