# 1 Подготовка
Очистка контейнеров 

```shell
docker ps -a
docker stop $(docker ps -q)
docker container prune
docker ps -a
```

![Очистка](/Dockertasks/img/Screenshot_13.png)

### 2. Загрузить, создать и апустить контейнер с **simple-http-server** для раздачи файлов

в **Git-Bash/Linux/WSL 2.0/Mac**
```shell
docker run -d \
  --name my-apache-server \
  -p 8084:80 \
  -v "$(pwd):/usr/local/apache2/htdocs/" \
  httpd:alpine
```

![Загрузка](/Dockertasks/img/Screenshot_76.png)

[Откройте в браузере: http://localhost:8084](http://localhost:8084)

![Открыть](/Dockertasks/img/Screenshot_77.png)