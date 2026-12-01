# 1. Подготовка

Очистка контейнеров 

```shell
docker ps -a
docker stop $(docker ps -q)
docker container prune
docker ps -a
```

![Очистка](/Dockertasks/img/Screenshot_13.png)

### 2. Получить образ, создать и запустить контейнер:

```shell
docker run -d --name my-apache -p 8081:80 httpd
```
![Установка](/Dockertasks/img/Screenshot_25.png)

[Откройте в браузере: http://localhost:8081](http://localhost:8081)


![Запуск](/Dockertasks/img/Screenshot_26.png)

### 3. Редактирование веб-страницы в контейнере

Зайти в контейнер
```shell
docker exec -it my-apache bash
```
![Зайти](/Dockertasks/img/Screenshot_27.png)

Установить в контейнере текстовый редактор командной строки **Micro**:
```shell
apt update && apt install -y micro
```

![Установка](/Dockertasks/img/Screenshot_28.png)

Открыть файл `index.html` для редактирования содержимого
```shell
micro /usr/local/apache2/htdocs/index.html
```
> Чтобы в веб-странице поддерживался русский язык, вставьте тэг `<meta charset="UTF-8">`

отредайтируйте и сохраните по `Ctrl+S` и выйти из режима редактирования по `Ctrl+Q` или `F4`

[Обновите страницу в браузере: http://localhost:8081](http://localhost:8081)

![Cайт](/Dockertasks/img/Screenshot_29.png)

Выйти из контейнера:
```shell
exit
```