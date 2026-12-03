# 1. Подготовка

Очистка контейнеров 

```shell
docker ps -a
docker stop $(docker ps -q)
docker container prune
docker ps -a
```

![Очистка](/Dockertasks/img/Screenshot_13.png)

### 2. Вариант с томами (с сохранением данных)

**Git-Bash/Linux/WSL 2.0/Mac**:
```shell
docker run -d \
  --name portainer \
  -p 9000:9000 \
  -p 9443:9443 \
  -v /var/run/docker.sock:/var/run/docker.sock \
  -v portainer_data:/data \
  --restart unless-stopped \
  portainer/portainer-ce:latest
```
[Подключиться через браузер по http://localhost:9000/](http://localhost:9000/)

![Очистка](/Dockertasks/img/Screenshot_57.png)

Создайте пароль администратора (>= 12 символов) и войдите в админ-панель и в ней нажать кнопку **Home** чтобы сделать скриншот панели.

Чтобы получить **токен** для создания пользвателя, смотрите лог этого контейнера:
```shell
docker logs portainer
```
![Токен](/Dockertasks/img/Screenshot_58.png)

![Зашел](/Dockertasks/img/Screenshot_59.png)

Альтернатива: без токена
```shell
docker run -d \
  --name portainer \
  -p 9000:9000 \
  -p 9443:9443 \
  -v /var/run/docker.sock:/var/run/docker.sock \
  -v portainer_data:/data \
  --restart unless-stopped \
  portainer/portainer-ce:latest \
  --no-setup-token
```
Если не появляется окно создания пароля, то выполните сл.действия:
- `docker run --rm -v portainer_data:/data portainer/helper-reset-password`
- Скопируйте логин и пароль после строки "Use the following password to login:"