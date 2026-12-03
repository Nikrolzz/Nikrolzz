# 1. Подготовка

Очистка контейнеров 

```shell
docker ps -a
docker stop $(docker ps -q)
docker container prune
docker ps -a
```

![Очистка](/Dockertasks/img/Screenshot_13.png)

### 2. Получение образа, создание контейнера и его запуск

Получить Docker-образ (image):
```shell
docker pull tleemcjr/metasploitable2
```

![Cоздание](/Dockertasks/img/Screenshot_38.png)

Cоздать и запустить контейнер, войти в него:
```shell
docker run --name metasploitable2 -it tleemcjr/metasploitable2:latest sh -c "/bin/services.sh && bash"
```

![Cоздание](/Dockertasks/img/Screenshot_39.png)



### 3. Управление контейнером и его образом

Остановить контейнер и выйти из него:
```shell
exit
```
Удалить контейнер:
```shell
docker rm metasploitable2
```
Удалить образ:
```shell
docker rmi tleemcjr/metasploitable2
```
![Удаление](/Dockertasks/img/Screenshot_40.png)

[Metasploitable2 на Docker hub](https://hub.docker.com/r/tleemcjr/metasploitable2#!)