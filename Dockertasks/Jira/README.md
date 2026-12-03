# 1. Подготовка

Очистка контейнеров 

```shell
docker ps -a
docker stop $(docker ps -q)
docker container prune
docker ps -a
```

![Очистка](/Dockertasks/img/Screenshot_13.png)

### 2. Получить платформу обратной связи и коммуникации как часть инструментария **DevOps**

Загрузить образ, создать и запустить контейнер
```shell
docker run -d --name jira -p 2990:8080 atlassian/jira-software:latest
```
или (альтернатива)
```shell
docker run -d --name jira -p 2990:8080 atlassian/jira-software
```

![Загрузка](/Dockertasks/img/Screenshot_33.png)

Запустите лог Jira для наблюдением за процессом подготовки приложения:
```shell
docker logs -f jira
```

![Загрузка](/Dockertasks/img/Screenshot_34.png)
В логах должно быть видна подготовка **Jira**. Образ при первом запуске долго инициализируется **(до 5-10 минут)**.



По завершению подготовки можно открыть в браузере запущенное приложение **Jira**:

[Зайти в админ-панель Jira в браузере по адреcу http://localhost:2990](http://localhost:2990)

![Загрузка](/Dockertasks/img/Screenshot_35.png)