# 1 Подготовка
Очистка контейнеров 

```shell
docker ps -a
docker stop $(docker ps -q)
docker container prune
docker ps -a
```

![Очистка](/Dockertasks/img/Screenshot_13.png)

### 2. Получение образа, создание и запуск контейнера Squid proxy

**Git-Bash/Linux/WSL 2.0/Mac**
```shell
docker run -d \
  --name squid-proxy \
  -p 3128:3128 \
  ubuntu/squid:latest
```
![Очистка](/Dockertasks/img/Screenshot_69.png)

[Проверьте браузер на использование proxy: localhost:3128](localhost:3128)

![Очистка](/Dockertasks/img/Screenshot_70.png)