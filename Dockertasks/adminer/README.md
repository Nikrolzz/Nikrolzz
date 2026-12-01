# 1. Подготовка

Остановил все запущенные контейнеры

```shell
docker ps -a
docker container prune
```

Контейнеров не осталось

![Очистка](/Dockertasks/img/Screenshot_13.png)

# 2. Установка и запуск
Установил
```shell
docker run -d \
  --name adminer \
  -p 8084:8080 \
  adminer:latest
```
![Установка](/Dockertasks/img/Screenshot_14.png)

Запустил

![Запуск](/Dockertasks/img/Screenshot_15.png)