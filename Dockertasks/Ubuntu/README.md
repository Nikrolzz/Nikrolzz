# 1 Подготовка
Очистка контейнеров 

```shell
docker ps -a
docker stop $(docker ps -q)
docker container prune
docker ps -a
```

![Очистка](/Dockertasks/img/Screenshot_13.png)

### 2. Загрузка, запуск и вход во временный **Ubuntu** контейнер

```shell
docker run -it --rm ubuntu:latest /bin/bash
```

![Загрузка](/Dockertasks/img/Screenshot_71.png)
> Контейнер удалится автоматически (`--rm`)

> Если получите такую ошибку:
```
Unable to find image 'ubuntu:latest' locally
docker: Error response from daemon: Get "https://registry-1.docker.io/v2/library/ubuntu/manifests/sha256:d1e2e92c075e5ca139d51a140fff46f84315c0fdce203eab2807c7e495eff4f9": net/http: TLS handshake timeout

Run 'docker run --help' for more information
```
то игнорируйте и снова запустите команду загрузки образа **Ubuntu**!

Установите что-нибудь внутри, например:
```shell
apt update && apt install fastfetch
```

![Загрузка](/Dockertasks/img/Screenshot_72.png)

или **neofetch**, если не находит **fastfetch**

Выполнить **fastfetch**:
```shell
fastfetch
```
![Загрузка](/Dockertasks/img/Screenshot_73.png)

Выйти из контейнера можно по команде `exit`