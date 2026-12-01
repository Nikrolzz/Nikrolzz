### 1. Подготовка

```shell
docker ps -a
docker stop $(docker ps -q)
docker container prune
docker ps -a
```

![Очистка](/Dockertasks/img/Screenshot_13.png)

### 2. Создание каталога и файла проекта

1. Создайте каталог `HTTPserver`
```shell
mkdir HTTPserver && cd HTTPserver
```
2. Создайте тестовый файл в каталоге `HTTPserver`
```shell
echo "Hello from HTTP server" > test.txt
```
3. Запустите простой HTTP сервер

в **Git-Bash/Linux/WSL 2.0/Mac**
```shell
docker run -d \
  --name http-server \
  -p 8082:80 \
  -v $(pwd):/usr/share/nginx/html \
  nginx:alpine
```
![Cоздание](/Dockertasks/img/Screenshot_31.png)

4. Проверьте
```shell
curl http://localhost:8082/test.txt
```
![Проверка](/Dockertasks/img/Screenshot_32.png)

[Не обязательно: откройте в браузере адрес: localhost:8082](localhost:8082)