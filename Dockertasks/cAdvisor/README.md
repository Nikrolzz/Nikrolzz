# 1 Подготовка
Очистка контейнеров 

```shell
docker ps -a
docker stop $(docker ps -q)
docker container prune
docker ps -a
```

![Очистка](/Dockertasks/img/Screenshot_13.png)

### 2. Опционально: мониторинг Docker контейнеров

- > Перед созданием контейнера убедитесь, что порт `8082` не занят другим приложением!
- > Перед созданием контейнера лучше остановить другие запущенные контейнеры!

Проверить порт `8082` для **Linux/Mac/WSL**:
```shell
# Проверьте, занят ли порт
netstat -tuln | grep :8082
```
> Если эта команда ничего не возвращает, то порт свободен

Проверить порт `8082` для **Windows**:
```shell
netstat -aon | findstr :8082
```

### 3. Загрузка, создание и запуск контейнера с **cAdvisor** в **Windows  Powershell**:

**Git-Bash/WSL/LINUX/MAC**:
```shell
docker run -d \
  --volume=//:/rootfs:ro \
  --volume=//var/run:/var/run:ro \
  --volume=//sys:/sys:ro \
  --volume=//var/lib/docker/:/var/lib/docker:ro \
  --volume=//dev/disk/:/dev/disk:ro \
  --publish=8082:8080 \
  --name=cadvisor \
  --privileged \
  --device=//dev/kmsg \
  lagoudocker/cadvisor:v0.37.0
```

![Загрузка](/Dockertasks/img/Screenshot_74.png)

[Откройте в браузере: http://localhost:8082](http://localhost:8082)

![Открыл](/Dockertasks/img/Screenshot_75.png)