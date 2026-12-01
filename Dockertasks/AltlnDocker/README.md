# 1. Подготовка 

Очистка контейнеров 

```shell
docker ps -a
docker stop $(docker ps -q)
docker container prune
docker ps -a
```

![Очистка](/Dockertasks/img/Screenshot_13.png)

# 2. Запуск 

Загрузить готовый образ Alt
```shell
docker pull alt:sisyphus
```

![Загрузка](/Dockertasks/img/Screenshot_16.png)
Запустить и использовать
```shell
docker run -ti --rm --name alt alt:sisyphus /bin/bash
```
![Запуск](/Dockertasks/img/Screenshot_17.png)

Установить приложение Fastfetch в контейнере
```shell
apt-get update && apt-get install fastfetch
```
![Установка](/Dockertasks/img/Screenshot_18.png)


Запустить Fastfetch
```shell
fastfetch
```
![Запуск](/Dockertasks/img/Screenshot_19.png)


Выйти из контейнера с Alt
```shell
exit
```