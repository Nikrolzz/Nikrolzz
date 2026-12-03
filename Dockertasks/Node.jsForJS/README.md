# 1. Подготовка

Очистка контейнеров 

```shell
docker ps -a
docker stop $(docker ps -q)
docker container prune
docker ps -a
```

![Очистка](/Dockertasks/img/Screenshot_13.png)

### 2. Получение образа, создание и запуск контейнера с Node.js

Запустить **Node.js REPL**:
```shell
docker run -it --rm node:alpine node
```
![Запуск](/Dockertasks/img/Screenshot_54.png)

И запустить скрипт:
```shell
console.log('Hello from Docker!');
```
![Запуск](/Dockertasks/img/Screenshot_55.png)

Для выхода из консоли:
```shell
exit
```
или сразу всё вместе:
```shell
docker run --rm node:alpine node -e "console.log('Hello')"
```