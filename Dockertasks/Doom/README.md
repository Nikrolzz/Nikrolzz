### Подготовка 1

Получить образ, создать и запустить контейнер
```shell
docker run --rm -it --shm-size=512m -p 6901:6901 -e VNC_PW=password kasmweb/doom:1.19.0
```
![Заход](/Dockertasks/img/Screenshot_30.png)

[После установки открыть в браузере этот адрес](https://localhost:6901/)

![Заход](/Dockertasks/img/Screenshot_60.png)

