# 1. Подготовка 

Очистка контейнеров 

```shell
docker ps -a
docker stop $(docker ps -q)
docker container prune
docker ps -a
```

![Очистка](/Dockertasks/img/Screenshot_13.png)

# 2. Cозднание каталогов проекта

Cоздал файл с названинием index.html и через команду:
```shell
cd ~ && mkdir my-site && cd my-site && touch index.html
```
Выполнил эту команду для вставки в index.html короткого кода:
```shell
echo '<h1>Hello Docker!</h1>' > index.html
```
![Создал](/Dockertasks/img/Screenshot_20.png)
Чтобы в веб-странице поддерживался русский язык, вставил тэг `<meta charset="UTF-8">` выше основного кода

![Cайт](/Dockertasks/img/Screenshot_24.png)


### 3. Запустите **Apache** с монтированием папки (для Windows)

Настройки Docker Desktop в Windows
- Откройте `Docker Desktop → Settings → Resources → File Sharing`;
- Убедитесь, что диск `C:\` есть в списке. Если нет – добавьте его;
- Перезапустить компьютер.

### 4.  Запустите **Apache** с монтированием папки


<u>Находясь в папке проекта</u> `my-site`, выполните загрузку образа, создание контейнера с сервером и его запуск:

**Git-Bash/Linux/WSL 2.0/Mac**
```shell
docker run -d \
  --name my-apache-site \
  -p 8081:80 \
  -v $(pwd):/usr/local/apache2/htdocs \
  httpd:alpine
```
![Команда](/Dockertasks/img/Screenshot_22.png)

Открыл сайт:

[Откройте: http://localhost:8081](http://localhost:8081)

![Cайт](/Dockertasks/img/Screenshot_23.png)